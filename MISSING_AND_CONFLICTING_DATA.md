# Missing and Conflicting Data

## Inaccessible HTML Routes on Source Server
- Direct HTTP GET requests to all 34 subpages on `https://punedentalcare.com/` returned `500 Internal Server Error` (`WordPress › Error`) during the crawl on 2026-12-10.
- Full content for all 28 pages and 8 blog posts was successfully recovered via `/wp-json/wp/v2/pages` and `/wp-json/wp/v2/posts`.
- `https://punedentalcare.com/SITEMAP.xml` (uppercase) returned `404 Not Found`; `sitemap.xml`, `page-sitemap.xml`, and `post-sitemap.xml` returned `200 OK`.

## Conflicting / Unclear Data Requiring Client Confirmation
1. **Email addresses**: Header/website uses `info@punedentalcare.com` while footer/older references use `drpriti_dwid@yahoo.co.in`. Both are preserved.
2. **Phone numbers**: `+91-96238 91893` and `+91-020 2663 2277` are both listed.
