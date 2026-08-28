# CLAUDE.md

Guidance for Claude (and any AI assistant) working in this repository. Read this before making changes.

## Project

A portfolio website for NetSuite implementation and development work. Single-page application, content-focused and minimalist. Visual reference: https://uzu.works/ - clean single-column layout, generous whitespace, restrained typography, subtle motion.

Scaffolded from the sibling `portfolio` repo; the two share structure, tokens, and conventions.

## Tech stack

- **Build tool:** Vite 6
- **Framework:** React 19 (functional components + hooks only, no class components)
- **Language:** JavaScript (JSX). No TypeScript.
- **Styling:** Tailwind CSS v4, via the `@tailwindcss/vite` plugin. CSS-first config: there is NO `tailwind.config.js`. Design tokens live in `@theme` inside `src/index.css`.
- **Motion:** CSS transitions and Tailwind utilities only (see `.reveal` in `src/index.css` + `useScrollReveal`). No animation libraries.
- **Routing:** react-router-dom v7. Two routes: `/` (Home) and `/recognition`. `BrowserRouter` basename is set to `import.meta.env.BASE_URL` so routes work under the `/netsuite-portfolio/` Pages path.
- **Deployment:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`). Served from the `/netsuite-portfolio/` subpath — see Deployment below.

Do not introduce new dependencies without flagging it first and explaining the tradeoff.

## Folder structure

```
netsuite-portfolio/
├── public/              # static assets served as-is (favicon.svg, images/, fonts/)
│   ├── images/          # static images referenced by URL (avatar, project shots, og.png)
│   └── fonts/           # self-hosted font files
├── src/
│   ├── main.jsx         # app entry point (mounts React, imports index.css)
│   ├── App.jsx          # root component; composes header, routes, footer
│   ├── index.css        # Tailwind import + @theme tokens + base + .reveal
│   ├── assets/          # images/fonts imported into components (bundled by Vite)
│   ├── components/
│   │   ├── ui/          # primitives: Carousel, ProjectCard, SocialLink
│   │   └── layout/      # structural: Container, Header, Footer
│   ├── sections/        # page sections: Hero, Projects, Education,
│   │                    #   Certifications, Accomplishments, FunFacts, Updates
│   ├── pages/           # route-level components: Home, Recognition
│   ├── hooks/           # custom hooks: useScrollReveal
│   ├── lib/             # framework-agnostic helpers: asset()
│   ├── data/            # content as data (see below)
│   └── styles/          # extra style partials (empty for now)
├── index.html           # Vite HTML entry (title, meta, OG tags)
├── vite.config.js       # Vite + react + tailwindcss plugins; '@' -> ./src alias
├── eslint.config.js     # flat ESLint config
├── CLAUDE.md
└── README.md
```

### Where things go

- **Content is data.** All editable content lives in `src/data/*.js` as plain objects/arrays: `bio`, `links`, `projects`, `education`, `certifications`, `accomplishments`, `funfacts`, `updates`, `recognition`. Sections map over that data. To change the site's text, edit `src/data/`, not the JSX.
- **Sections hide themselves when empty.** Every data-driven section returns `null` on an empty array, so the scaffold renders cleanly with no content. Preserve that guard when adding sections.
- **`components/` vs `sections/`:** components are reusable and context-free; sections are page-specific compositions. `ProjectCard` is a component; the `Projects` list is a section.
- **`assets/` vs `public/`:** import from `assets/` when you want Vite to hash/optimize the file; put it in `public/` only when it needs a stable URL (favicon, OG image, images referenced by string path in data files).
- **`lib/` vs `hooks/`:** `hooks/` is React-specific; `lib/` is pure functions with no React dependency.

## Design tokens

Defined once in `src/index.css` under `@theme` and consumed as Tailwind utilities:

- Colors: `surface`, `surface-muted`, `surface-hover`, `ink`, `ink-muted`, `line`, `accent` (e.g. `bg-surface`, `text-ink`, `border-line`, `hover:text-accent`). The theme is fixed dark, built around the `#161920` background.
- `max-w-content` sets the single-column reading width.

Change a color once in `@theme` and it updates everywhere. Do not hardcode hex values in markup.

## Conventions

- **Components:** one per file, PascalCase filename matching the default export (`ProjectCard.jsx`).
- **Non-components:** camelCase filenames (`useScrollReveal.js`, `bio.js`).
- **Imports:** use the `@/` alias for anything under `src/` (e.g. `@/data/bio.js`). Order external -> internal.
- **Styling:** Tailwind classes inline. Extract a component before reaching for repeated class strings; reference tokens, not raw hex.
- **Accessibility:** semantic HTML first, alt text on images, visible focus states, and the reveal animation already respects `prefers-reduced-motion`.
- **Responsive:** mobile-first; layer `sm:`/`md:` breakpoints up.

## Commands

- `npm install` - install dependencies
- `npm run dev` - start the Vite dev server
- `npm run build` - production build to `dist/`
- `npm run preview` - preview the production build locally
- `npm run lint` - run ESLint

## Working style

- Keep changes small and focused. Don't refactor unrelated code in the same change.
- Match existing patterns before inventing new ones.
- No premature abstraction - extract a component/hook at two real usages, not one hypothetical one.
- When a decision has tradeoffs, state them plainly rather than silently picking.

## Deployment

Hosted on GitHub Pages from `https://hoangcodes.github.io/netsuite-portfolio/`.

- CI: `.github/workflows/deploy.yml` runs on push to `main` — `npm ci`, `npm run build`, then publishes `dist/` to Pages. It also copies `index.html` to `404.html` as an SPA fallback.
- `npm ci` requires a committed `package-lock.json`. Run `npm install` once and commit the lockfile, or the Pages workflow will fail.
- Base path: because the site lives under `/netsuite-portfolio/`, `vite.config.js` sets `base: '/netsuite-portfolio/'` for production builds (dev stays at `/`).
- Asset paths: string paths to `/public` files (in `src/data/`) are NOT rewritten by Vite. Always wrap them with `asset()` from `src/lib/asset.js` when rendering, or they 404 under the subpath.
- One-time setup: in the GitHub repo, Settings -> Pages -> Build and deployment -> Source = GitHub Actions. Then push to `main`.
- Custom domain later: set `base` back to `'/'` in `vite.config.js`.

## Current state

Fully scaffolded and building. All `src/data/` files are empty placeholders, so the site renders as a header, an empty hero, and a footer until content is added. `public/images/` is empty. `node_modules/` and `package-lock.json` are not committed yet; run `npm install` to generate the lockfile and commit it.
