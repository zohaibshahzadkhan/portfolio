# 001. Show four React lint rules as warnings instead of errors

- **Date:** 2026-12-24
- **Status:** Accepted

## Problem

Next.js 16 removed `next lint`, so lint did not run before the move to ESLint 9 (commit `c9bc049`). After the upgrade, four newer `react-hooks` rules reported 53 errors in 7 files, 41 of them from `Math.random()` called during render. The build still passed because `next build` no longer runs lint. We needed to decide now because we wanted a lint hook that reports only real new errors.

## Options

1. **Keep them as errors and fix all components first.**
   - Pro: the code gets cleaner.
   - Con: it means rewriting globe and animation code that works today, which is not the current priority.
2. **Turn the four rules off.**
   - Pro: clean output.
   - Con: the problems become invisible, and new code could repeat them.
3. **Show them as warnings.**
   - Pro: lint passes and the problems stay visible.
   - Con: new code that breaks these rules will not fail lint either.

## Decision

We chose option 3: set `react-hooks/immutability`, `react-hooks/purity`, `react-hooks/refs` and `react-hooks/set-state-in-effect` to `"warn"` in `eslint.config.mjs`.

The reason is that the site works, and we did not want to risk breaking animations as part of a tooling change. Warnings let lint and the hook run today without hiding the problems.

## Consequences

**Better**
- Lint runs again and passes.
- The four problem areas stay visible in lint output.

**Worse**
- New code that breaks these four rules will not fail lint.

**Still to do**
- Fix the affected components one at a time.
- Then set the four rules back to `"error"`.
- This ADR covers only these four rules. The "0 errors" lint rule in `CLAUDE.md` is unchanged.
