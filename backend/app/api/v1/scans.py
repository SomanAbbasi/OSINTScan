import asyncio
import json
from datetime import datetime, timezone
from fastapi import APIRouter, HTTPException, Request, Response, status
from sse_starlette.sse import EventSourceResponse

from backend.app.core.manager import scan_manager
from backend.app.core.rate_limiter import rate_limiter
from backend.app.core.scanner import load_platform_rules, run_scan_job
from backend.app.schemas.scan import (
    ScanCreateRequest,
    ScanResponse,
    ScanSummary,
)

router = APIRouter()


@router.post("", response_model=ScanResponse, status_code=status.HTTP_201_CREATED)
async def create_scan(payload: ScanCreateRequest, request: Request, response: Response):
    # 1. Rate Limiting Check
    client_ip = request.client.host if request.client else "unknown"
    allowed, retry_after = rate_limiter.is_allowed(client_ip)
    if not allowed:
        response.headers["Retry-After"] = str(retry_after)
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail=f"Rate limit exceeded. Try again in {retry_after} seconds.",
        )

    if payload.inputType != "username":
        raise HTTPException(status_code=400, detail="Only personal username checks are available.")
    if payload.engines and any(engine.lower() != "whatsmyname" for engine in payload.engines):
        raise HTTPException(status_code=400, detail="Only the reviewed WhatsMyName catalog is available.")

    sites = load_platform_rules(payload.categories)
    if not sites:
        raise HTTPException(status_code=400, detail="No public profile rules match the selected categories.")

    session = scan_manager.create_scan(
        target=payload.target,
        input_type="username",
        engines=["WhatsMyName"],
        username=payload.target,
        total_platforms=len(sites),
    )
    session.task = asyncio.create_task(run_scan_job(session, sites))

    return ScanResponse(
        scanId=session.scan_id,
        target=session.target,
        username=session.username,
        inputType=session.input_type,
        engines=session.engines,
        status=session.status,
        totalPlatforms=session.total_platforms,
        createdAt=session.created_at.isoformat(),
        eventStreamUrl=f"/api/v1/scans/{session.scan_id}/events",
    )


@router.get("/{scan_id}/events")
async def stream_scan_events(scan_id: str, request: Request):
    session = scan_manager.get_scan(scan_id)
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Scan ID '{scan_id}' not found or expired.",
        )

    async def event_generator():
        queue = session.add_subscriber()
        try:
            # Yield initial sync event
            yield {
                "event": "scan_sync",
                "id": f"{session.scan_id}-sync",
                "data": json.dumps({
                    "scanId": session.scan_id,
                    "target": session.target,
                    "username": session.username,
                    "inputType": session.input_type,
                    "engines": session.engines,
                    "status": session.status,
                    "totalPlatforms": session.total_platforms,
                    "resultsCount": len(session.results),
                }),
            }

            # If already completed or cancelled, yield final summary
            if session.status in ("completed", "cancelled", "failed"):
                summary = session.to_summary()
                yield {
                    "event": f"scan_{session.status}",
                    "id": f"{session.scan_id}-final",
                    "data": json.dumps(summary.model_dump()),
                }
                await asyncio.sleep(0.1)
                return

            # Listen for new events from queue
            while True:
                if await request.is_disconnected():
                    break
                try:
                    event = await asyncio.wait_for(queue.get(), timeout=15.0)
                    yield {
                        "event": event.type,
                        "id": event.eventId,
                        "data": json.dumps(event.data),
                    }
                    if event.type in ("scan_completed", "scan_cancelled", "scan_failed"):
                        await asyncio.sleep(0.1)
                        break
                except asyncio.TimeoutError:
                    # Send periodic keep-alive ping
                    yield {
                        "event": "ping",
                        "data": json.dumps({"time": datetime.now(timezone.utc).isoformat()}),
                    }
        finally:
            session.remove_subscriber(queue)

    return EventSourceResponse(
        event_generator(),
        headers={
            "Cache-Control": "private, no-store",
            "X-Accel-Buffering": "no",
        },
    )


@router.get("/{scan_id}", response_model=ScanSummary)
async def get_scan_summary(scan_id: str):
    session = scan_manager.get_scan(scan_id)
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Scan ID '{scan_id}' not found or expired.",
        )
    return session.to_summary()


@router.post("/{scan_id}/cancel")
async def cancel_scan(scan_id: str):
    success = scan_manager.cancel_scan(scan_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Scan could not be cancelled (either not found or already finished).",
        )
    return {"message": "Scan cancelled successfully.", "scanId": scan_id}
