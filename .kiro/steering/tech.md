# Tech Stack

## Core Technologies
- **HTML5** — semantic markup, single `index.html` entry point
- **CSS3** — vanilla CSS, no preprocessor or framework
- **JavaScript (ES6+)** — vanilla JS, no build step or bundler

## Libraries
- **Chart.js** — loaded via CDN (`cdn.jsdelivr.net`), used for the pie chart visualization

## Storage
- **localStorage** — all data persistence is client-side; no backend, no API calls

## Build & Tooling
- No build system, bundler, or package manager
- No compilation step — files are served/opened directly in the browser
- No test framework currently in place

## Common Commands
Since there is no build system, there are no build/test commands. To run the app, open `index.html` directly in a browser or serve it with any static file server, e.g.:

```bash
npx serve .
# or
python -m http.server
```
