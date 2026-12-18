"""Rules for deriving the public profile catalog from the pinned archive."""

import re
from urllib.parse import urlsplit


PUBLIC_CATEGORIES = frozenset({
    "art", "blog", "business", "coding", "finance", "gaming", "health",
    "hobby", "images", "misc", "music", "news", "shopping", "social", "tech", "video",
})

# Includes adult-oriented services outside the upstream adult category and
# sources whose checks concern archives, recovery, breach records, or unlisted content.
EXCLUDED_DOMAINS = frozenset({
    "archive.org", "cavalier.hudsonrock.com", "chatovka.net", "filmot.com", "furaffinity.net",
    "imginn.com", "imgsrc.ru", "leakix.net", "malpedia.caad.fkie.fraunhofer.de",
    "mym.fans", "pr0gramm.com", "sofurry.com", "unlistedvideos.com",
    "refsheet.net", "toyhou.se", "weasyl.com", "massageanywhere.com",
    "twoplustwo.com", "vapenews.ru", "ilgmforum.com", "rutracker.org",
    "mega.nz", "topwar.ru", "twitchtracker.com",
})

EXCLUDED_NAMES = frozenset({
    "discord (invite)", "roblox", "scribd (document)", "searchengines", "sepia search (peertube)",
    "wordpress.com (deleted)", "wordpress.com (private)", "x", "tweetapus", "znanija",
})

SENSITIVE_NAME = re.compile(
    r"porn|onlyfans|justforfans|fansly|xhamster|xnxx|xvideos|stripchat|livejasmin|redgifs|"
    r"\b(?:adult|nsfw|escort|fetish|bdsm|hentai|swingers)\b",
    re.IGNORECASE,
)
SENSITIVE_PATH = re.compile(
    r"/(?:register|signup|login|recovery|password-reset|check_username|validate_username|validate)(?:[./?]|$)",
    re.IGNORECASE,
)


def public_url_template(url):
    parsed = urlsplit(url)
    host = (parsed.hostname or "").rstrip(".").removeprefix("{account}.")
    return (
        parsed.scheme == "https"
        and bool(host)
        and not parsed.username
        and not parsed.password
        and not any(host == domain or host.endswith(f".{domain}") for domain in EXCLUDED_DOMAINS)
        and not host.endswith(".adult")
        and not SENSITIVE_NAME.search(host)
        and not SENSITIVE_PATH.search(parsed.path)
    )


def public_profile_rule(site):
    check = site["uri_check"]
    display = site.get("uri_pretty") or check
    headers = site.get("headers") or {}
    return (
        site["cat"] in PUBLIC_CATEGORIES
        and site.get("valid", True)
        and site["name"].casefold() not in EXCLUDED_NAMES
        and not SENSITIVE_NAME.search(site["name"])
        and not site.get("post_body")
        and "{account}" in check
        and all(key.casefold() in {"accept", "accept-language", "user-agent"} for key in headers)
        and public_url_template(check)
        and public_url_template(display)
    )
