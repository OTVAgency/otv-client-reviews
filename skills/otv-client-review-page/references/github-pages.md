# GitHub Pages publishing

Prefer purpose-built GitHub tools for repository reads and writes. Use the existing authenticated Git workflow or browser for capabilities absent from the connector. Never expose or write credentials into source or command output.

Agency reference patterns inspected November 14, 2026:
- `OTVAgency/collins-market-review`: public viewer with separate content data and static assets; persistent approvals live in a separate service. Public viewing and feedback persistence are distinct.
- `OTVAgency/cmc-review-b2ea3fa5`: stable event routes; only client-facing exports belong on the public site.
- `OTVAgency/otv-third-layer-review`: GitHub Pages deployment workflow; useful hosting precedent, not OTV color guidance.

Master repository: `OTVAgency/otv-client-reviews`.
- `skills/otv-client-review-page/`: reusable instructions, template and builder.
- `reviews/<client>.json` and `reviews/<client>/assets/`: publication-safe project input.
- `docs/<client>/`: generated standalone site.
- `docs/index.html`: neutral agency entry page, not an index of clients.

Use a separate directory for each client. Do not push the whole task workspace or a prior hosting system's metadata. Commit only explicitly selected paths. The public repository may expose source files outside the Pages publishing folder; review the entire commit for private data.

For a simple static site, enable Pages using the main branch and `/docs`. Confirm the actual Pages settings and returned deployed URL. A successful commit is not a successful deployment. Poll the Pages build/check result until terminal, then request the client page and assets without a cookie jar, Authorization header or sign-in bypass. Check they return the expected content rather than an authentication or error page. Open the published URL in a browser to verify the actual result.

Add `noindex,nofollow` to review pages and omit a public client listing. These reduce accidental discovery but do not create access control. If confidentiality matters, use an approved guest-access host instead of pretending an obscure URL is private.

Preserve earlier versions and unrelated clients. For shared template changes, rebuild only selected pages and check affected pages before publishing. Do not silently restyle all clients.
