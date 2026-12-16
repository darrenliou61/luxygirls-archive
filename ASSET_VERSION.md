# Shared asset version policy

Current site-wide asset cache version: `20261216-25`.

## Rule

- All local CSS and JavaScript references in HTML pages, plus the dynamically loaded `index-tabs.css`, use the same query string: `?v=20261216-25`.
- Keep the original stylesheet and script filenames, loading order, and page-specific asset selection unchanged.
- When a shared CSS or JavaScript file changes, increment the site-wide version once and update every local CSS/JS reference across all HTML pages in the same commit.
- Do not update versions on external URLs, images, JSON data requests, YouTube URLs, or other non-CSS/JS resources.
- After updating, search all HTML files for local `.css` and `.js` references and confirm there are no mixed versions or unversioned local assets.

This policy keeps browser cache invalidation predictable and prevents pages from loading stale shared styles or scripts.
