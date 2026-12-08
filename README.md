# SudaSoft.sd

Arabic, right-to-left company and product site for SudaSoft. The site uses static HTML, CSS, and browser JavaScript modules and requires no build step.

- `index.html` contains the page sections, product details, and contact number.
- `styles/base.css` defines the typography and shared styles. `styles/sections.css` styles the page sections.
- `scripts/` contains the mobile navigation and product filters. All product information remains available without JavaScript.
- `assets/` contains the supplied SudaSoft logo and the locally served IBM Plex Arabic font with its license.

Run `python -m http.server 8000` in this directory and open `http://localhost:8000` to preview.

Netlify automatically publishes the repository root to <https://sudasoft-sd.netlify.app/> on pushes to main. GitHub Pages also serves the root of `main`.

Netlify serves the branded `/downloads/` routes in `_redirects`. Both copies of the site link to those routes. Update the corresponding redirect when publishing a new Windows installer.
