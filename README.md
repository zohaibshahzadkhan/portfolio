# Portfolio

The personal site of Zohaib Shahzad, Frontend / Full-Stack Engineer in Berlin.
It shows my projects and work history, and it's where I practise performance
and accessibility on a real page.

**Live:** https://my-portfolio-iota-ten-10.vercel.app/

## Results

Lighthouse on the live site, 24 December 2026:

| | Mobile | Desktop |
|---|---|---|
| Performance | 87 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

## Performance

- **Headline animation moved from JavaScript to CSS.** The headline used to stay
  hidden until JavaScript ran. LCP in Chrome DevTools: 2.97 s to 1.1 s.
- **Three blurred spotlights reduced to one.** Rendering time in Chrome
  DevTools: 1,505 ms to 304 ms.
- **The 3D globe loads only when it is near the screen**, using
  `IntersectionObserver` and a dynamic import.
- **Card and border animations run only while they are on screen.**
- **The confetti file loads only when someone clicks the copy button.**

Known gap: mobile still loads unused JavaScript, mostly from the animation
library.

## Accessibility

- Every button and link is one Tab stop with a visible focus outline
- The navigation is a labelled landmark, and hidden links can't be focused
- Informative images have alt text, and decorative ones are skipped
- axe DevTools reports 0 issues

Automated checks don't prove full WCAG compliance, so I also test with the
keyboard.

## Tech stack

Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS,
Framer Motion, three.js, Sentry, Vercel

## Run it locally

```bash
npm ci
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run build` | Builds the static site into `out/` |
| `npm run lint` | Runs ESLint |
| `npx tsc --noEmit` | Checks types |

## How I work on it

- **Decisions** are recorded in [`docs/adr`](./docs/adr).
- **Claude Code hooks** run the type check and lint after every AI edit. See
  [`.claude`](./.claude).
- **`/senior-review`** reviews my branch in a separate agent before I open a
  pull request.

## Credits

Some visual effects are based on components from
[Aceternity UI](https://ui.aceternity.com/).

## Contact

[LinkedIn](https://www.linkedin.com/in/zohaibshahzad00/) ·
[GitHub](https://github.com/zohaibshahzadkhan)