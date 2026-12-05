# SudaSoft.sd

Arabic, right-to-left company and product site for SudaSoft. The site uses static HTML, CSS, and browser JavaScript modules and requires no build step.

- `index.html` contains the page sections, product details, and public release links.
- `styles/base.css` defines the typography and shared styles. `styles/sections.css` styles the page sections.
- `scripts/` contains the mobile navigation and product filters. All product information remains available without JavaScript.
- `assets/` contains the supplied SudaSoft logo and the locally served IBM Plex Arabic font with its license.

Run `python -m http.server 8000` in this directory and open `http://localhost:8000` to preview.

GitHub Pages serves the root of `main`. The public site is at <https://mohamedfadlala.github.io/sudasoft-sd/>. Contact links use this repository’s GitHub Discussions.
