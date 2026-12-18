import asyncio
import json
import time
from typing import Any, AsyncIterator, Dict, List, Optional
import httpx

from backend.app.config import get_settings
from backend.app.core.classifier import classify_response
from backend.app.core.security import build_safe_check_url
from backend.app.plugins.base import BaseOSINTPlugin
from backend.app.schemas.platform import PlatformRule
from backend.app.schemas.scan import OSINTModuleResult, PlatformStatus

settings = get_settings()


class WhatsMyNamePlugin(BaseOSINTPlugin):
    id = "whatsmyname"
    name = "WhatsMyName"
    version = "1.0.0"
    description = "Checks candidate public profiles against the reviewed WhatsMyName catalog."
    icon = "user-check"
    supported_input_types = ["username"]

    def _load_rules(self, category_filter: Optional[List[str]] = None) -> List[PlatformRule]:
        if not settings.SITES_FILE.exists():
            return []
        with open(settings.SITES_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)

        rules = []
        for raw in data.get("sites", []):
            if not raw.get("enabled", True):
                continue
            if category_filter and raw.get("category") not in category_filter:
                continue
            try:
                rules.append(PlatformRule(**raw))
            except Exception:
                continue
        return rules

    async def execute(
        self,
        target: str,
        input_type: str,
        options: Optional[Dict[str, Any]] = None,
    ) -> AsyncIterator[OSINTModuleResult]:
        categories = options.get("categories") if options else None
        sites = self._load_rules(categories)
        if not sites:
            return

        semaphore = asyncio.Semaphore(settings.SCAN_MAX_CONCURRENCY)
        limits = httpx.Limits(max_keepalive_connections=20, max_connections=50)

        # Queue to stream results as they finish
        result_queue: asyncio.Queue[Optional[OSINTModuleResult]] = asyncio.Queue()

        raw_target = (options.get("raw_target") if options else None) or target
        candidates = [target.lower()]
        if raw_target != target.lower():
            candidates.append(raw_target)

        async def worker(client: httpx.AsyncClient, site: PlatformRule):
            start_time = time.monotonic()
            try:
                build_safe_check_url(site.uriCheck, candidates[0], site.stripBadChar)
            except Exception as e:
                res = OSINTModuleResult(
                    sourceName=self.name,
                    category="username",
                    target=raw_target,
                    status="error",
                    platformName=site.displayName,
                    profileUrl=None,
                    metadata={"error": str(e), "category": site.category},
                )
                await result_queue.put(res)
                return

            async with semaphore:
                try:
                    headers = {
                        "User-Agent": settings.USER_AGENT,
                        "Accept-Language": "en-US,en;q=0.9",
                        "Cookie": "SOCS=CAESHAgBEhJnd3NfMjAyMzA4MTAtMF9SQzIaAmVuIAEaBgiAo_CmBg; CONSENT=YES+cb.20210720-07-p0.en+FX+410",
                    }
                    if site.headers:
                        headers.update(site.headers)

                    final_res = None
                    for candidate in candidates:
                        url = build_safe_check_url(site.uriCheck, candidate, site.stripBadChar)
                        profile_url = site.uriPretty.replace("{account}", candidate) if site.uriPretty else url

                        if site.postBody:
                            body_str = json.dumps(site.postBody) if isinstance(site.postBody, (dict, list)) else str(site.postBody)
                            post_payload = body_str.replace("{account}", candidate)
                            resp = await client.post(
                                url,
                                content=post_payload,
                                headers=headers,
                                timeout=settings.SCAN_SITE_TIMEOUT_SECONDS,
                                follow_redirects=True,
                            )
                        else:
                            resp = await client.get(
                                url,
                                headers=headers,
                                timeout=settings.SCAN_SITE_TIMEOUT_SECONDS,
                                follow_redirects=True,
                            )

                        duration_ms = int((time.monotonic() - start_time) * 1000)
                        e_str = site.eString.replace("{account}", candidate) if site.eString else ""
                        m_str = site.mString.replace("{account}", candidate) if site.mString else ""

                        status_enum, confidence_enum, reason = classify_response(
                            status_code=resp.status_code,
                            body_text=resp.text,
                            e_code=site.eCode,
                            e_string=e_str,
                            m_code=site.mCode,
                            m_string=m_str,
                            protections=site.protection,
                        )

                        status_str = "found" if status_enum == PlatformStatus.FOUND else (
                            "rate_limited" if status_enum in (PlatformStatus.RATE_LIMITED, PlatformStatus.BLOCKED) else (
                                "not_found" if status_enum == PlatformStatus.NOT_FOUND else "error"
                            )
                        )

                        final_res = OSINTModuleResult(
                            sourceName=self.name,
                            category="username",
                            target=raw_target,
                            status=status_str,
                            platformName=site.displayName,
                            profileUrl=profile_url if status_str == "found" else None,
                            metadata={
                                "platformId": site.id,
                                "category": site.category,
                                "confidence": confidence_enum.value,
                                "detectionReason": reason,
                                "durationMs": duration_ms,
                                "requiresManualVerification": site.requiresManualVerification,
                            },
                        )
                        if status_str == "found":
                            break

                    if final_res:
                        await result_queue.put(final_res)

                except httpx.TimeoutException:
                    res = OSINTModuleResult(
                        sourceName=self.name,
                        category="username",
                        target=target,
                        status="error",
                        platformName=site.displayName,
                        profileUrl=None,
                        metadata={"error": "Timeout", "category": site.category},
                    )
                    await result_queue.put(res)
                except Exception as e:
                    res = OSINTModuleResult(
                        sourceName=self.name,
                        category="username",
                        target=target,
                        status="error",
                        platformName=site.displayName,
                        profileUrl=None,
                        metadata={"error": str(e), "category": site.category},
                    )
                    await result_queue.put(res)

        async def run_all():
            async with httpx.AsyncClient(limits=limits, verify=False) as client:
                tasks = [asyncio.create_task(worker(client, site)) for site in sites]
                await asyncio.gather(*tasks, return_exceptions=True)
            await result_queue.put(None)

        task_runner = asyncio.create_task(run_all())

        try:
            while True:
                item = await result_queue.get()
                if item is None:
                    break
                yield item
        finally:
            if not task_runner.done():
                task_runner.cancel()
