# AGENTS.md

## Project

Next.js portfolio (App Router, React, TypeScript, Tailwind CSS). Use **pnpm** for every install and script. Do not use npm or yarn.

### Commands

- `pnpm install` — install dependencies
- `pnpm dev` — dev server at http://localhost:3000
- `pnpm lint` — ESLint
- `pnpm build` — production build (runs `next-sitemap` afterward)

There is no test script.

### Layout

- `app/` — routes, layouts, MDX pages, and API routes
- `components/` — UI
- `util/` — helpers and hooks
- `styles/` — global CSS

### Conventions

- TypeScript is strict. Match the style of the file you are editing.
- Keep changes small and local. Do not refactor unrelated code.
- Do not commit secrets. Environment values stay out of the repo.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->