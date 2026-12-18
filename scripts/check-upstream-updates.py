#!/usr/bin/env python3
"""Check the pinned local archive derivative without importing upstream changes."""

import hashlib
import json
from pathlib import Path

from site_policy import public_profile_rule

ROOT = Path(__file__).resolve().parent.parent
clean = ROOT / "wmn-data.json"
manifest = json.loads((ROOT / "data" / "manifest.json").read_text(encoding="utf-8"))
payload = clean.read_text(encoding="utf-8")
data = json.loads(payload)

if hashlib.sha256(payload.encode("utf-8")).hexdigest() != manifest["file_sha256"]:
    raise SystemExit("The cleaned catalog differs from the pinned manifest.")
if len(data["sites"]) != manifest["total_sites"] or not all(map(public_profile_rule, data["sites"])):
    raise SystemExit("The cleaned catalog includes an unexpected rule.")

for path, field in [("data/generated/sites.json", "sites"), ("data/platform-display.json", "platforms")]:
    generated = json.loads((ROOT / path).read_text(encoding="utf-8"))[field]
    if {item["name"] for item in generated} != {item["name"] for item in data["sites"]}:
        raise SystemExit(f"{path} does not match the cleaned catalog.")

print(f"Verified the pinned catalog and its generated indexes ({len(data['sites'])} reviewed rules).")
