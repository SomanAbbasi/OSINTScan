# OSINTScan

[OSINTScan](https://www.osintscan.app) is a personal digital-footprint and account-security tool maintained by Soman Abbasi. It checks candidate public profiles for your own username. A possible match does not establish account ownership.

## Development

The Next.js frontend lives in `frontend/`. The FastAPI backend runs the reviewed username checks. The frontend and API must be deployed together so the live scanner and platform directory use the same catalog.

```sh
npm --prefix frontend ci
python -m pip install -r backend/requirements.txt
npm run dev:backend
```

In a second terminal:

```sh
npm run dev:frontend
```

Verify changes with `npm run lint`, `npm run build`, and `python -m pytest backend/tests`. See [frontend environment options](frontend/.env.example) for the support inbox override, consent-gated analytics, and AdSense ownership verification.

## Dataset and attribution

The scanner uses the checked-in [cleaned WhatsMyName dataset](wmn-data.json), derived from the 691-rule archive published November 9, 2026. WhatsMyName is copyright 2015–2026 Micah Hoffman and is available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Credit goes to [WhatsMyName and its contributors](https://github.com/WebBreacher/WhatsMyName).

OSINTScan excludes adult, dating, archived, and out-of-scope checks and publishes a reviewed subset under the same license. The archive commit and original checksum are recorded in [the data manifest](data/manifest.json). Runtime checks and the directory use generated files derived from the local catalog.

```sh
python scripts/merge-site-data.py
python scripts/generate-platform-index.py
python scripts/validate-site-rules.py
python scripts/check-upstream-updates.py
```

To reproduce the cleaned source from the original archive, pass a local copy of the JSON from the commit in the manifest to `python scripts/import-upstream-data.py <file>` before rebuilding the indexes. The import verifies the archive checksum and applies the repository policy before writing any dataset.

## Advertising setup

`ADSENSE_PUBLISHER_ID` adds the optional account verification meta tag. Use the authorized seller record from AdSense in `frontend/public/ads.txt`. Ownership verification and the placeholder do not load ad code. Configure the applicable consent flow before enabling the advertising slot on editorial pages. Keep ads away from the username form and results.
