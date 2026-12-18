#!/usr/bin/env python3
"""Reproduce the cleaned catalog from a local copy of the exact upstream archive."""

import argparse
import hashlib
import json
from pathlib import Path

from site_policy import public_profile_rule

ROOT = Path(__file__).resolve().parent.parent
ARCHIVE_COMMIT = "abcb19d6809f0e963e353819c571133b45b6a106"
ARCHIVE_SHA256 = "a8b8385bee4b4c79f1fcdd458749ec89ba9d8dab94230353d09020b90b436324"
ARCHIVE_DATE = "2026-11-09"
ARCHIVE_COUNT = 691


def write_json(path, data):
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")


def import_archive(source):
    archive = source.read_bytes()
    if hashlib.sha256(archive).hexdigest() != ARCHIVE_SHA256:
        raise SystemExit("The supplied file does not match the pinned 2026-11-09 archive.")
    data = json.loads(archive)
    if len(data["sites"]) != ARCHIVE_COUNT:
        raise SystemExit("Unexpected archive size.")

    data["sites"] = [site for site in data["sites"] if public_profile_rule(site)]
    data["categories"] = sorted({site["cat"] for site in data["sites"]})
    cleaned = ROOT / "wmn-data.json"
    write_json(cleaned, data)

    schema_path = ROOT / "wmn-data-schema.json"
    schema = json.loads(schema_path.read_text(encoding="utf-8"))
    schema["properties"]["sites"]["items"]["properties"]["cat"]["enum"] = data["categories"]
    write_json(schema_path, schema)

    write_json(ROOT / "data" / "manifest.json", {
        "upstream_repository": "https://github.com/WebBreacher/WhatsMyName",
        "upstream_commit_sha": ARCHIVE_COMMIT,
        "upstream_file_sha256": ARCHIVE_SHA256,
        "upstream_archive_date": ARCHIVE_DATE,
        "upstream_total_sites": ARCHIVE_COUNT,
        "file_sha256": hashlib.sha256(cleaned.read_bytes()).hexdigest(),
        "total_sites": len(data["sites"]),
        "enabled_sites": len(data["sites"]),
        "disabled_sites": 0,
        "categories_count": len(data["categories"]),
        "authors_count": len(data["authors"]),
        "dataset_license": "CC BY-SA 4.0",
        "dataset_copyright": "Copyright (C) 2015-2026 Micah Hoffman",
        "generated_data_version": "1.0.0",
        "provenance_notes": "Filtered to reviewed public profile checks and adapted for OSINTScan self-audits.",
    })
    print(f"Retained {len(data['sites'])} of {ARCHIVE_COUNT} archive rules.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path, help="Local copy of the pinned upstream JSON")
    import_archive(parser.parse_args().archive)
