# iris-template-docs

A clean, production-quality documentation site template built with React + Vite.

## Stack
- React 18
- Vite
- Vanilla CSS (zero dependencies beyond React)

## Features
- Sidebar navigation with sections
- Live search across all docs
- Markdown rendering (headings, code blocks, tables, bold, inline code, links)
- Table of contents on each page
- Previous / Next page navigation
- Collapsible sidebar
- Mobile friendly

## Pages
- **Home** — Search bar, quick links, all docs by section
- **Doc Page** — Full markdown content with TOC and prev/next nav

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Adding New Docs Pages

Edit `src/data/docs.js` — add a new object to the `docs` array:

```js
{
  id: 9,
  slug: "my-new-page",
  section: "Getting Started",   // groups in sidebar
  title: "My New Page",
  description: "Short description shown on home page.",
  content: `# My New Page\n\nContent here in markdown...`
}
```

That's it. The sidebar, search, and home page update automatically.

## Customizing

- **Brand name / logo** → `src/components/Sidebar.jsx` (top logo section)
- **Accent color** → search `#0f172a` and replace with your brand color
- **Dummy product name** → search "Flowdesk" and replace with your product name

## Build for Production

```bash
npm run build
```

Deploy the `/dist` folder anywhere — Vercel, Netlify, GitHub Pages.

---
*Part of the Iris website template collection*
