# Shared asset version policy

Current site-wide asset cache version: `20261220-26`.

## Rule

- All local CSS and JavaScript references in public HTML pages and the admin entry page, plus the dynamically loaded `index-tabs.css`, use the same query string: `?v=20261220-26`.
- Keep original stylesheet and script filenames, loading order, and page-specific asset selection unchanged.
- When a shared CSS or JavaScript file changes, increment the site-wide version once and update every local CSS/JS reference across all HTML pages in the same commit.
- Do not update versions on external URLs, images, JSON data requests, YouTube URLs, or other non-CSS/JS resources.
- After updating, search all HTML files for local `.css` and `.js` references and confirm there are no mixed versions or unversioned local assets.
- Page-specific card, metadata, and typography rules must remain scoped to the page and category that requested them; do not move a single-member exception into a site-wide selector.
- Shared CSS may contain only genuinely shared presentation rules. If a rule belongs to one page, keep it in that page's stylesheet or scope it with that page's body class and identifying data attributes.

This policy keeps browser cache invalidation predictable and prevents pages from loading stale shared styles or scripts.
