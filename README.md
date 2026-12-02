# Landing Page

A Next.js landing page built with the App Router, TypeScript and Tailwind CSS.

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **React 19**
- **TypeScript** (strict mode, `@/*` → `src/*`)
- **Tailwind CSS v4** (CSS-first theming via `@theme`)
- **ESLint** (`eslint-config-next`)

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

The app runs at http://localhost:3000.

## Scripts

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start the dev server               |
| `npm run build`     | Production build                   |
| `npm run start`     | Serve the production build         |
| `npm run lint`      | Run ESLint                         |
| `npm run typecheck` | Type-check without emitting output |

## Project structure

```
src/
├── app/                  # Routes, layouts, global styles (App Router)
│   ├── globals.css       # Tailwind entry + design tokens
│   ├── layout.tsx        # Root layout: fonts, metadata, header/footer
│   └── page.tsx          # Home page: composes sections
├── components/
│   ├── layout/           # Site chrome (header, footer)
│   ├── sections/         # Page sections (hero, features, …)
│   └── ui/               # Reusable primitives (button, container)
├── lib/                  # Framework-agnostic helpers and config
│   ├── constants.ts      # Site config, navigation, content data
│   └── utils.ts          # `cn()` class-name merger
└── types/                # Shared TypeScript types
```

### Conventions

- Files are `kebab-case`; components are exported as named `PascalCase` exports.
- Components are Server Components by default — add `"use client"` only when a
  component needs state, effects or browser APIs.
- Import through the `@/` alias (`@/components/ui/button`), not relative paths
  that climb directories.
- Content lives in `src/lib/constants.ts` so sections stay presentational.
