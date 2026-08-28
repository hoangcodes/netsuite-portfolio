# NetSuite Portfolio

A portfolio site for NetSuite implementation and development work. Minimalist,
content-focused single-page app.

## Stack

Vite 6 · React 19 (JavaScript/JSX) · Tailwind CSS v4 · react-router-dom v7 ·
CSS/Tailwind motion only.

## Status

Scaffolded from the [portfolio](https://github.com/hoangcodes/portfolio) repo.
Structure, tooling, and components are in place; all content in `src/data/` is
empty placeholder. Edit those files and drop images into `public/images/` to
fill it in.

See [CLAUDE.md](./CLAUDE.md) for structure, conventions, and where things go.

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build -> dist/
npm run preview  # preview production build
npm run lint     # ESLint
```

## Deployment

GitHub Pages via GitHub Actions on push to `main`. One-time setup: repo
Settings -> Pages -> Build and deployment -> Source = **GitHub Actions**.
