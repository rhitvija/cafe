# Chai & Co.

The original `index.html` converted into a Next.js (App Router) page.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/layout.js` – root layout; imports Bootstrap CSS and page metadata.
- `app/page.js` – the café page (navbar, hero, menu cards, hours, visit, footer).
- `app/bootstrap-client.js` – loads Bootstrap's JS bundle in the browser so the navbar drawer works.
- `index.html` – the original static page, kept for reference. It is not used by Next.js.

Bootstrap 6.0.0-alpha.1 is installed from npm instead of the CDN links the original page used.
