# Redirects (old firstrate.no URLs)

* Source of truth: `src/data/redirects.json` (old path -> new path).
* `npm run redirects` regenerates `vercel.json` (301 rules, with and without trailing slash). Commit both files.
* Old URL list: **TODO(client)** – the full list of current firstrate.no URLs must be supplied; only the URLs known from the approved prototype are mapped today.
* Old single-page service anchors (`/tjenester#executivesearch` …): the fragment never reaches the server, so these cannot be 301s. `/tjenester/` runs a small script that forwards a known `#anchor` to the matching service page (`src/data/service-anchors.json`).
