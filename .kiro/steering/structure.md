# Project Structure

```
/
├── index.html        # Single entry point — all markup lives here
├── css/
│   └── style.css     # All styles — layout, components, dark mode, responsive
└── js/
    └── script.js     # All application logic — state, DOM manipulation, chart, localStorage
```

## Conventions

### HTML (`index.html`)
- One HTML file; no templating engine
- External scripts loaded at the bottom of `<body>` (except CDN in `<head>`)
- IDs are used to reference DOM elements from JS (e.g. `expenseForm`, `transactionList`)

### CSS (`css/style.css`)
- No classes for JS behavior — IDs and semantic element selectors are preferred
- Dark mode is implemented via a `.dark` class toggled on `<body>`
- Responsive layout uses a single `@media (max-width: 768px)` breakpoint
- Compact formatting: properties on separate lines, minimal whitespace

### JavaScript (`js/script.js`)
- No modules — all code is in a single global script
- State is held in a top-level `transactions` array
- `localStorage` keys: `"transactions"` (JSON array), `"darkMode"` (boolean string)
- DOM updates always go through `renderData()`, which calls `updateBalance()` and `updateChart()`
- `Date.now()` is used as a unique transaction ID
- Currency formatting uses `Intl.NumberFormat` with `en-US` / `USD`
- Chart instance is stored in `chart` variable; destroyed and recreated on every render

## Key Patterns
- **Render on change**: any mutation to `transactions` must call `saveData()` then `renderData()`
- **No frameworks**: keep all additions in vanilla JS/CSS — do not introduce React, Vue, jQuery, etc.
- **CDN only**: external libraries are loaded via CDN script tags in `index.html`, not npm packages
