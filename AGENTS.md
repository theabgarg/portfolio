# theabgarg.com

Abhishek Garg's portfolio. Next.js 16 (App Router), React 19, TypeScript, Tailwind v4 + CSS Modules, on Vercel.

## Before you finish

- `npm run build` must pass (it also type-checks). Type errors inside `.next/` mean a stale cache: delete `.next/` and rebuild.
- `npm run lint` must stay clean.
- Next.js 16 differs from older versions: check `node_modules/next/dist/docs/` before using an unfamiliar API.

## Where to change things

- **Site text** (role, tagline, links, experience, projects): `src/data/profile.ts`. Don't hard-code copy in components.
- **Title, description, keywords**: `src/app/layout.tsx`
- **Social share image**: `src/app/opengraph-image.tsx`. Its text is hard-coded, so update it whenever the role or tagline changes.

## Positioning

Abhishek is branded as a **Software Engineer** who builds real-time trading systems end to end (React/TypeScript and Go). Never use "Frontend Engineer/Developer" as his title. `REDESIGN_BRIEF.md` is outdated on this point.

## Rules

- Never invent numbers, metrics or claims. Use a `TODO` placeholder and ask.
- Performance is part of the pitch: no heavy dependencies; lazy-load big things.
- Keep pages accessible: semantic HTML, keyboard navigation, visible focus, and support for `prefers-reduced-motion`.
- Don't commit or push unless asked.
