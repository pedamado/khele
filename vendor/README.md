# Vendorized Assets (`public/vendor/`)

## Zero-CDN Policy

All webfonts and third-party JavaScript/CSS libraries used by **Khēlē (`khele`)** are **vendorized locally** inside `public/vendor/`. No runtime `<script>`, `<link>`, or `@font-face` requests are sent to external CDNs—ensuring offline reliability, deterministic archival, privacy, and FAIR-compliant self-contained GitHub Pages hosting.

Any future libraries added for interactive prototypes (e.g., `p5.js`, `opentype.js`) must be stored here as unmodified upstream releases alongside their exact version, source URL, and license text.

---

## Inventory

### `fonts/ibm-plex-sans/` — IBM Plex Sans Variable
- **Package:** `@ibm/plex-sans-variable` `v1.0.0`
- **Copyright:** Copyright © 2017 IBM Corp. with Reserved Font Name `"Plex"`
- **License:** [SIL Open Font License 1.1](fonts/ibm-plex-sans/OFL.txt) (permits modification, bundling, and public GitHub redistribution)
- **Upstream Source:** `https://cdn.jsdelivr.net/npm/@ibm/plex-sans-variable@1.0.0/` (`IBM/plex`)
- **Files:**
  - `IBMPlexSansVar-Roman.woff2` (`wght: 100–700`, `wdth: 75%–100%`)
  - `IBMPlexSansVar-Italic.woff2` (`wght: 100–700`, `wdth: 75%–100%`)
  - `ibm-plex-sans.css` (local `@font-face` stylesheet)
  - `OFL.txt` (full SIL Open Font License 1.1 text)
