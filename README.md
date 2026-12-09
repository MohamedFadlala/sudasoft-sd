# SudaSoft.sd

Arabic, right-to-left company and product site for SudaSoft. The site uses static HTML, CSS, and browser JavaScript modules and requires no build step.

- `index.html` contains the page sections, product details, and contact number.
- `styles/base.css` defines the typography and shared styles. `styles/sections.css` styles the page sections.
- `scripts/` contains the mobile navigation and product filters. All product information remains available without JavaScript.
- `assets/` contains the supplied SudaSoft logo and the locally served IBM Plex Arabic font with its license.

Run `python -m http.server 8000` in this directory and open `http://localhost:8000` to preview.

GitHub Pages publishes the repository root from `main` at <https://sudasoft.sd/>.

Product pages link to the static pages under `downloads/`. When publishing a new Windows installer, update the release asset URL in both the refresh and fallback link on the matching download page, and update the version and size on its product page.
