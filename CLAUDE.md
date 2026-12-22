# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Next.js dev server (http://localhost:3000)
- `npm run build` — static export to `out/` (`output: 'export'` in next.config.mjs)
- `npm run start` — serves a production build (not used for the static export)
- `npx tsc --noEmit` — typecheck. Use this before finishing work: `next.config.mjs` sets `typescript.ignoreBuildErrors: true`, so `next build` will not catch type errors.
- `npm run lint` is broken: Next 16 removed `next lint`, so it fails with "Invalid project directory". Don't rely on it; `.eslintrc.json` (extends `next/core-web-vitals`) is only used by editors.
- No test framework is configured; there are no tests to run.

Install with `npm ci` (CI uses npm; there is a `package-lock.json`, no yarn lock).

## Architecture

Single-page portfolio on Next.js 16 App Router + React 19 + Tailwind 3. Production is hosted on Vercel (live at my-portfolio-iota-ten-10.vercel.app). The build is still a static export (`output: 'export'`), which Vercel serves from `out/`. Pushes to `main` trigger the Vercel build and deploy automatically. Path alias `@/*` maps to the repo root.

- **Content lives in `data/index.ts`.** Nav items, hero grid cards, projects, testimonials, companies, work experience and social links are all exported arrays there. Edit copy here, not in the components. `data/globe.json` and `data/confetti.json` are assets for the globe and confetti animations.
- **Page composition:** `app/page.tsx` stacks the sections in order: `FloatingNav` → `Hero` → `Grid` → `RecentProjects` → `Recommendations` → `Experience` → `Footer`. `Grid` renders `gridItems` through `components/ui/BentoGrid.tsx`, which also mounts the `GridGlobe` in card id 2.
- **Globe:** `components/ui/GridGlobe.tsx` is the configurable wrapper (colors, rotation, rings, initial position); it loads `components/ui/Globe.tsx` via `next/dynamic` with `ssr: false`, because it needs WebGL (three / three-globe / @react-three/fiber). Keep three.js code out of server rendering.
- **Theme:** `app/layout.tsx` wraps the app in `next-themes` (`app/theme-provider.tsx`) with `defaultTheme="dark"` and class-based dark mode. Colors are CSS variables in `app/globals.css`, consumed through `tailwind.config.ts` (which also defines custom `black-*`/`white-*` palette entries used by the pages, e.g. `bg-black-100`).
- **Animation/UI primitives** under `components/ui/` (Spotlight, MovingBorder, CanvasRevealEffect, TextGenerateEffect, etc.) are reusable effects; section components in `components/` compose them.
- **Utilities:** `lib/utils.ts` exports `cn()` (clsx + tailwind-merge) for class merging.
- **Observability:** Sentry is wired via `instrumentation.ts` (server/edge register) and `sentry.{client,server,edge}.config.ts`; `next.config.mjs` wraps the config with `withSentryConfig`. Client replay masks all text and blocks media.

## Gotchas

- `next.config.mjs` exports a static site, so anything that needs a Node runtime (API routes, server actions, `next start` features) will not work in production.
- `app/layout.tsx` and `data/index.ts` have open TODOs (Open Graph image; a testimonial's real title). Resolve them only when the user provides the content.

## Working modes

The first word of my message sets the mode. If there is no keyword, use pair mode.

### Tutor mode: `TUTOR:`

When I start a message with "TUTOR:", do not write or edit code.
Ask me one question at a time, point me to the relevant docs page,
and review what I wrote. Only give a code snippet if I say "SHOW ME".

- Explain why something matters before how to do it, in plain language.
- Give a hint when I am stuck, not the solution.
- Use examples from this codebase.
- Wait for my answer before moving to the next topic.

### Pair mode (default)

- Inspect the code first, then propose a plan and list the files you will change.
- Wait for my approval before significant changes.
- Work in small steps and explain every significant change.
- Preserve existing design and functionality.
- Do not add unnecessary dependencies.

### Delegate mode: `DELEGATE:`

For boilerplate, test scaffolding, refactors and docs. Complete the task without
stopping for questions, then summarise what changed and how you checked it.
I review the diff before it is merged.

## Accessibility

Target: WCAG 2.2 AA. For UI changes, check semantic HTML, alt text, keyboard
navigation, focus indicators, colour contrast, form labels and screen-reader output.

Never claim full WCAG compliance based only on automated testing.

## Quality targets

- Lighthouse: >= 85 for Performance, Accessibility, Best Practices and SEO.
- Zero serious or critical axe violations.

Record real before-and-after results. Never invent test results or claim that
something passed without checking it.