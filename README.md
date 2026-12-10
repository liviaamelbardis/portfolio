# liviaabuls.com

Static portfolio site, rebuilt from Wix in December 2026. Plain HTML and CSS, no build step.

- `index.html`: homepage
- `eb-operations-redesign.html`, `everbright-change-orders.html`, `homeowner-portal-early-access.html`: case studies behind a simple NDA password screen (`js/gate.js`). This signals confidentiality; it is not real security.
- `css/style.css`: all styles
- `images/`: web-sized images (WebP/JPEG)
- `originals/`: full-resolution source images and the second résumé PDF from Wix. Not deployed (see `.vercelignore`).
- `FIXES.md`: running list of copy and design fixes

Hosted on Vercel. `vercel.json` turns on clean URLs, so `/eb-operations-redesign` serves `eb-operations-redesign.html`, matching the old Wix addresses.
