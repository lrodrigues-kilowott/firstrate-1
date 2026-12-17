# Redirects (old firstrate.no URLs)

* Source of truth: `src/data/redirects.json` (old path -> new path, all 301).
* `npm run redirects` regenerates `vercel.json` (rules with and without trailing slash). Commit both files.
* **TODO(client):** the full list of current firstrate.no URLs. Only the URLs known from the approved prototype are mapped today.
* Old service anchors (`/tjenester#executivesearch` ...): the `#fragment` never reaches the server, so it cannot be a 301. The anchors still work on the `/tjenester/` overview, which keeps every section. Each section now links to its own service page.

# Environment

| Variable | Effect |
| --- | --- |
| `VERCEL_ENV=production` **and** `SITE_URL` set explicitly (live project only) | indexable build: no noindex, real robots.txt |
| anything else, including the `*.vercel.app` test site | `<meta name="robots" content="noindex, nofollow">` and `robots.txt` with `Disallow: /` |
| `SITE_URL` | origin for canonical, hreflang, og:*, sitemap, schema, llms.txt (default `https://www.firstrate.no`) |
| `PUBLIC_GTM_ID` | GTM container; nothing is loaded when empty |
| `PUBLIC_FORM_ENDPOINT` | enquiry form endpoint |
