# Warehouse Stock Monitor

## How to run

- This project doesn't use any **frameworks**, **libraries**, **bundlers**, **build tools**. To run the app, you need to start static local server, because this app uses **type="module"** script tag.
- Use VS Code extension: **Live Server** or install **Python** and run `python -m http.server 8000` inside root folder along with `index.html`. Python server available at `http://localhost:8000`. Live Server opens the page by itself.
- Also there is a **github pages** [preview](https://stanislam.github.io/de7-parthner-test-task/)

## What's done / missing

- All basic requirements are met.
- Mobile design plan changed to scrollable table instead of cards.
- No automated tests.
- Error messages are the raw status text, not friendly Ukrainian messages.

## Time Spent

- Approximately **12h**
- Spent much more time than planned
- I underestimated how long it takes with plain HTML, CSS and JS only.

## Project structure

- `index.html` - page shell (header + #root)
- `src/`
  - `index.js` - entry point: first load + "Оновити" button
  - `index.css` - CSS variables, breakpoints, imports
  - `js/`
    - `api.js` - Northwind OData requests + data validation
    - `init.js` - fetches data, renders all sections
    - `models/product.js` - Product class (needsReorder(), stockValue)
    - `components/` - DataTable, Filters, Remains, Loader, ErrorCard
  - `css/`
    - `reset.css`
    - `components/` - styles for single UI elements (table, button, …)
    - `sections/` - styles for page sections (header, filters, remains)
  - `assets/icons/` - SVG icons
- `sql/queries.sql` - three SQL queries
- `docs/design/` - design mockups (desktop, mobile, loading states)
- `AI_NOTES.md` - notes on working with AI
