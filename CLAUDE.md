# CLAUDE.md

## Project

"Warehouse Stock Monitor" — a test task for the De7 SAP AI Launch program (Trainee SAP Fiori, AI Developer).
A small web app that loads products from the Northwind OData V4 service and shows which items need reordering, plus three SQL queries and AI-usage notes.

- Data source: https://services.odata.org/V4/Northwind/Northwind.svc/ (read-only, no keys)
- Entity sets: Products, Categories, Suppliers
- Deployed via GitHub Pages from a public repo

## Stack and constraints

- Plain HTML, CSS and JavaScript only. **No frameworks, no libraries, no build step.**
- Use `async/await` for HTTP requests.
- Styles and scripts live in separate files inside `./src`.
- The repo is public: never add personal data or API keys.

## Repo layout

```
index.html        app page
*.css / *.js      styles and scripts
sql/queries.sql   the three SQL queries
AI_NOTES.md       notes on working with AI (written by me)
README.md         how to run, what's missing, time spent
./docs/*          design references and documentation
```

## Key requirements (app)

- Table columns: name, category, supplier, price, stock, status.
- "Needs reorder" = `!Discontinued && UnitsInStock <= ReorderLevel`; highlight those rows.
- Summary above the table, computed from **currently visible rows**: count, number needing reorder, stock value = Σ `UnitPrice × UnitsInStock` (2 decimals).
- Category filter, case-insensitive name search, sort by price and by stock.
- Loading state and a clear error message if the service fails.
- `Product` class with `needsReorder()` method and `stockValue` property; table and summary must use them.
- Must read well on a 375 px wide phone screen.

## How we work together

- **I write most of the code.** Don't write or change code unless I ask.
- When I ask you to write something **non-trivial, give me a plan first** and wait for my approval before writing code.
- Trivial changes (a typo, a one-line fix) can be done directly.
- I review every line you write, so keep changes small, focused and easy to read. I must be able to explain and modify all code in an interview.
- Prefer explaining and pointing me in the right direction over handing me finished solutions.
- Don't add dependencies, tooling or files beyond the layout above without asking.
- You may add notes to `AI_NOTES.md` when I ask (e.g. after I review a task), following its existing table format.

## Code style

- Clear, descriptive names; small functions.
- Handle errors explicitly (network, non-OK responses, bad data).
- Keep it simple: readable over clever.
