# Portfolio

Personal developer portfolio of Clavitus, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

Astro renders every page as static HTML. Interactive bits (GitHub widgets, the fake
notification, mermaid diagrams, copy-to-clipboard) run as small vanilla `<script>`
islands, so no client-side framework is shipped.

## Project Setup

```sh
npm install
```

## Commands

All commands are run from the project root:

| Command           | Action                                   |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the dev server at `localhost:4321` |
| `npm run build`   | Build the production site to `./dist/`   |
| `npm run preview` | Preview the production build locally     |
| `npm run check`   | Type-check the project (`astro check`)   |
| `npm run lint`    | Lint the project with ESLint             |
| `npm run format`  | Format the project with Prettier         |

## Project Structure

```
src/
├── components/     # Astro components (static markup + vanilla JS islands)
├── layouts/        # Base layout with global <head> meta tags
├── lib/            # Markdown rendering + build-time post helpers
├── pages/          # File-based routes (Astro)
│   ├── index.astro
│   ├── impressum.astro
│   ├── easteregg.astro
│   ├── wp-admin.astro
│   ├── 404.astro
│   └── post/[...slug].astro
└── styles/         # Global CSS (Tailwind + custom styles)
```

Blog posts and the PGP public key live in `public/block-posts/*.md` and
`public/keys/*`, and are read at **build time** into static `/post/<slug>` pages.

## Push it like this on the server

```bash
npm run build && scp -r dist/* root@clavitus.dmz:/var/www/portfolio
```
