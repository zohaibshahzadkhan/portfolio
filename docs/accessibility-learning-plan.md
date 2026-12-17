# Accessibility & Lighthouse Learning Plan

A stage-by-stage plan for the portfolio cleanup exercise. You do the work; the tutor explains each stage, checks your results, and only then moves on. Nothing in this document is a claimed result: every score, count, and "done" below is filled in by measurement.

## Goals

- Understand website accessibility and WCAG 2.2 AA.
- Learn to find and fix accessibility issues with axe DevTools and Lighthouse.
- Add alt text to every image (informative images get descriptive alt; decorative images get `alt=""`).
- Confirm the meta description, and add an Open Graph image.
- Make the footer year come from code, not a hard-coded value.
- Reach **at least 85** in Lighthouse Performance, Accessibility, Best Practices, and SEO (baseline target, agreed to be 85 rather than 90).
- Reach **zero serious or critical axe violations**.
- Record baseline and final measurements, and document the improvements.

## Project facts this plan relies on

- **Static export.** `next.config.mjs` sets `output: 'export'`. Builds go to `out/`, which is gitignored. All measurements use a local production build (`npm run build`, then serve `out/`).
- **Metadata** is in `app/layout.tsx`. The description already matches the Hero one-liner in `components/Hero.tsx`.
- **Open Graph:** `app/layout.tsx` has a TODO. There is no `public/og.png` and no `metadataBase` yet.
- **Footer year:** `components/Footer.tsx` uses `new Date().getFullYear()`. It is dynamic in code, but under static export it runs at build time.
- **Images** are plain `<img>` tags. Alt text is checked by hand and by axe, not by the framework.
- **Headings:** several `<h1>` elements exist (`Approach.tsx`, `Experience.tsx`, `Footer.tsx`, `RecentProjects.tsx`).
- **Performance-heavy parts:** the three.js globe (`components/ui/GridGlobe.tsx`), Lottie JSON (`data/confetti.json` 614 KB, `data/globe.json` 513 KB), and Sentry client config (`sentry.client.config.ts`).
- **Assets:** `public/` is about 27 MB and is copied into `out/`. Some SVGs (`p1`–`p4`, `b1`) appear unreferenced; confirm before any deletion.
- **Tooling:** `npm run lint` is broken on Next 16. Use `npx tsc --noEmit` for typechecks.

## How each stage is structured

Every stage has the same sections:

- **Learn:** what to understand.
- **Why it matters:** the reason in terms of real users.
- **Do:** the steps.
- **Tools:** what you use.
- **Expected outcome:** what should be true afterwards.
- **Verify:** how you prove it.

Time estimates total about 4 hours of hands-on work, with reading included.

---

## Stage 0: Setup and baseline (about 30 min)

**Learn:** what a production build is and why Lighthouse results depend on how the page is served and on the device profile (mobile vs desktop).

**Why it matters:** a score is only meaningful against a fixed baseline. Without one, you cannot prove that a change helped.

**Do:**
1. From the repo root: `npm ci`, then `npm run build`.
2. Serve the static output, for example `npx serve out` (or any static server), and note the URL.
3. Install **axe DevTools** as a Chrome extension.
4. Record the commit hash (`git rev-parse --short HEAD`), today's date, and the Chrome version.
5. In Chrome DevTools, open the **Lighthouse** panel. Run **mobile** and **desktop**, all four categories, in an incognito window with extensions disabled except axe.
6. Run axe DevTools on the page and note the count of issues by impact.
7. Write the baseline numbers into the "Baseline" section at the end of this file.

**Tools:** Node/npm, a static server, Chrome DevTools, Lighthouse, axe DevTools.

**Expected outcome:** a baseline table with four Lighthouse scores (mobile and desktop), an axe count by impact, the commit hash, and the date.

**Verify:** the baseline table has numbers for every cell, and the commit hash matches `git log -1`. No cell is left blank or estimated.

---

## Stage 1: WCAG 2.2 AA and reading axe results (about 25 min)

**Learn:**
- The four WCAG principles: Perceivable, Operable, Understandable, Robust (POUR).
- The AA criteria most likely to matter here:
  - 1.1.1 Non-text content (alt text)
  - 1.3.1 Info and relationships (headings, lists)
  - 1.4.3 Contrast minimum (4.5:1 for normal text)
  - 2.4.7 Focus visible
  - 2.5.8 Target size minimum (24×24 CSS px)
  - 4.1.2 Name, role, value (links and buttons need accessible names)
- What axe **impact** levels mean: critical, serious, moderate, minor.

**Why it matters:** WCAG AA is the standard most accessibility laws and audits refer to. Serious and critical issues block real users, such as screen-reader users or keyboard-only users.

**Do:** open the axe results from Stage 0 and sort them into the table in the Baseline section. For each issue, write the WCAG criterion it maps to and the component it comes from.

**Tools:** axe DevTools, the WCAG 2.2 quick reference (w3.org).

**Expected outcome:** you can read an axe result and name the rule, impact, element, and WCAG criterion.

**Verify:** for the top three issues, you can explain in one sentence why each one blocks a user.

---

## Stage 2: Alt text (about 30 min)

**Learn:**
- **Informative** images need alt text that says what the image conveys.
- **Decorative** images need `alt=""`. An empty alt tells screen readers to skip the image. A missing `alt` attribute is an error.
- Alt text should not start with "image of" or "picture of".

**Why it matters:** screen-reader users hear the alt text instead of seeing the image. Missing alt breaks the content; wrong alt adds noise.

**Do:** audit every `<img>` and decide informative or decorative. Files to check:
- `components/Footer.tsx` (social icons, currently `alt={info.name}`)
- `components/Recommendations.tsx` (two logos use the same `alt={company.name}`; decide whether one should be `""`)
- `components/RecentProjects.tsx` (project covers and tech icons)
- `components/Experience.tsx` (thumbnail, currently `alt=""`; decide whether it is decorative)
- `components/ui/BentoGrid.tsx` (images with `alt=""`)
- `components/Grid.tsx` (not yet audited)

Make the change in the component (not in the data file unless the alt comes from data), rebuild, and re-run axe.

**Tools:** a text editor, `grep -rn "<img" components`, axe DevTools.

**Expected outcome:** every image has an `alt` attribute. Informative images have a clear description. Decorative images have `alt=""`.

**Verify:** `grep -rn "<img" components app` shows an `alt` on each line (or on the next line for multi-line tags). axe reports no `image-alt` violations.

---

## Stage 3: Meta description and Open Graph image (about 35 min)

**Learn:**
- The `<meta name="description">` tag and what it is used for (search snippets and link previews).
- Open Graph (`og:`) tags, and why they must use **absolute** URLs.
- Next.js `metadataBase`, which turns relative image paths into absolute URLs.

**Why it matters:** when someone shares your link, the preview card is built from these tags. A missing or relative image URL means no preview image.

**Do:**
1. Open `out/index.html` and confirm the description tag matches the Hero one-liner in `components/Hero.tsx`.
2. The tutor asks you a few plain questions about the Open Graph image (name and tagline to show, colours or mood, text only or with a photo). Answer them.
3. The tutor creates `public/og.png` at **1200×630 px**, the standard social-preview size.
4. Add `metadataBase` (set to `https://my-portfolio-iota-ten-10.vercel.app`) and `openGraph.images` in `app/layout.tsx`. Remove the TODO comment there once done.
5. Rebuild and check `out/index.html` for `og:image` with an absolute URL.

**Tools:** `out/index.html`, Chrome DevTools, a link-preview tool of your choice (do not paste private information into outside services).

**Expected outcome:** `out/index.html` contains the description and an absolute `og:image` URL pointing to a 1200×630 image that exists in `out/`.

**Verify:** `grep -o 'og:image[^>]*' out/index.html` shows an `https://` URL, and that file exists in `out/`.

---

## Stage 4: Footer year (about 10 min)

**Learn:** the difference between **build-time** and **runtime** values. Under `output: 'export'`, `new Date().getFullYear()` is evaluated when `npm run build` runs, so the year is baked into the HTML.

**Why it matters:** the page is correct until the next build. If you never rebuild, the year goes stale.

**Do:**
1. Confirm the current year in `out/index.html`.
2. Decide with the tutor whether to keep the build-time value (simple, and correct for a rebuilt static site) or render the year on the client.
3. Document the decision and the reason in this file.

**Tools:** `grep -o "Copyright[^<]*" out/index.html`.

**Expected outcome:** you can explain whether the year is build-time or runtime, and why your choice is appropriate for a static export.

**Verify:** the year in `out/index.html` matches the build date, and the decision is written in the Decision log below.

---

## Stage 5: Fix serious and critical axe violations (about 45 min)

**Learn:**
- Heading structure: one `<h1>` per page, no skipped levels (`h1` → `h2` → `h3`).
- Accessible names for links and buttons.
- Colour contrast (4.5:1 for normal text, 3:1 for large text).
- Visible focus indicators.

**Why it matters:** these are the most common serious and critical axe findings, and they affect keyboard and screen-reader users most.

**Do:** starting from the Stage 0 list, fix serious and critical issues one at a time. Candidate areas:
- Multiple `<h1>` elements: `components/Approach.tsx`, `components/Experience.tsx`, `components/Footer.tsx`, `components/RecentProjects.tsx`. Keep one `<h1>` and change the others to `<h2>` or `<p>` where appropriate.
- Link and button names: check `components/Footer.tsx` social links and `components/ui/FloatingNav.tsx`.
- Contrast and focus: check the colours in `tailwind.config.ts` and `app/globals.css`.

After each change, rebuild and re-run axe.

**Tools:** axe DevTools, `npm run build`, a text editor, `npx tsc --noEmit`.

**Expected outcome:** zero serious and zero critical axe violations.

**Verify:** axe DevTools on the served `out/` build reports zero serious and zero critical issues, and `npx tsc --noEmit` passes.

---

## Stage 6: Performance and Best Practices (about 40 min)

**Learn:**
- The core metrics: **LCP** (Largest Contentful Paint), **CLS** (Cumulative Layout Shift), **TBT** (Total Blocking Time). LCP and TBT matter most for the Performance score.
- Why large JavaScript bundles and large SVGs slow pages down.
- What Best Practices checks, such as console errors, missing favicons, and HTTPS.

**Why it matters:** slow or unstable pages lose visitors, especially on mobile networks.

**Do:**
1. Read the Lighthouse "Opportunities" and "Diagnostics" sections from the baseline. Pick the top two items.
2. Confirm which `public/` SVGs are unused (`p1`–`p4`, `b1`) by searching the code. Ask before removing anything.
3. Add a favicon (`app/icon.*` or `public/favicon.ico`). The tutor will guide the file choice.
4. Review `sentry.client.config.ts`: the current `tracesSampleRate: 1` is a candidate to lower. Decide with the tutor.
5. Re-run Lighthouse (mobile and desktop) after each change.

**Tools:** Lighthouse, Chrome DevTools Network and Performance panels, `grep`, `du -ah public`.

**Expected outcome:** Performance, Accessibility, Best Practices, and SEO each at 85 or higher, or a documented reason for any gap.

**Verify:** a Lighthouse run on the served `out/` build shows each category at 85 or higher (mobile and desktop).

---

## Stage 7: Final measurements and write-up (about 25 min)

**Learn:** why you run a test several times. Lighthouse scores vary between runs, so use the median of 3 runs.

**Why it matters:** a single run can be lucky or unlucky. A median is a fair comparison with the baseline.

**Do:**
1. Re-run Lighthouse three times on mobile and three times on desktop. Record the median for each category.
2. Run axe DevTools on the final build and record counts by impact.
3. Fill in the Final section below and compare it with the Baseline.
4. Write one sentence per improvement explaining what changed and why it helped.
5. Note anything still below target and the reason.

**Tools:** Lighthouse, axe DevTools, a spreadsheet or text file for the medians.

**Expected outcome:** a before-and-after comparison that someone else could reproduce.

**Verify:** every number in the Final section has a matching Lighthouse or axe run, and the commit hash and date are recorded.

---

## Decision log

Record decisions here as you make them.

| Date | Decision | Reason |
|---|---|---|
| 2026-12-15 | Lighthouse and accessibility targets set to ≥ 85 (Performance, Accessibility, Best Practices, SEO), replacing ≥ 90 in `CLAUDE.md` | Agreed as the baseline target for this exercise, so the before-and-after comparison uses one bar. |
| 2026-12-16 | Keep the Hero text animation as it is (`stagger(0.2)` in `components/ui/TextGenerateEffect.tsx`). Mobile LCP is therefore bounded by the animation (about 3 s after the animation starts, plus any delay before JavaScript starts it). **Superseded by the 2026-12-17 row below.** | The user chose to keep the design at that time. The remaining mobile LCP gap was accepted as a known trade-off; other improvements focus on work that delays the animation from starting. |
| 2026-12-17 | Change the Hero text stagger from `0.2` to `0.02` in `components/ui/TextGenerateEffect.tsx`. The user made this change on purpose. | To reduce LCP. The image-build Lighthouse runs (Performance 68, LCP 8.5 s, TBT 450 ms median) were taken with `0.02`, so they already include this change. No re-run is needed for this. |
| 2026-12-16 | Render `GridGlobe` only when it is near the viewport: `IntersectionObserver` in `components/ui/GridGlobe.tsx` (globe code loads on scroll, not on page load). | The globe's JavaScript was competing with the Hero text animation on the main thread, which delayed the LCP element (`span.text-purple.opacity-0`). Measured effect below. |
| | Footer year: _to be decided in Stage 4_ | |

## Baseline (Stage 0)

| Measure | Mobile | Desktop |
|---|---|---|
| Performance | 44 | 68 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 96 |
| SEO | 100 | 100 |

- Scores are from three Lighthouse runs per device on commit `310efc1` in Chrome 156.0.8078.79. All three runs gave the same value for each score, so the median equals each run. Pages were cleared before each run.
- Mobile LCP 27.1 s, Total Blocking Time 4,450 ms, First Contentful Paint 1.4 s, Cumulative Layout Shift 0, Speed Index 3.6 s (mobile report). LCP element: `span.text-purple.opacity-0`, element render delay 3,270 ms.

- axe issues by impact (critical / serious / moderate / minor): _not yet measured_
- Commit hash: `310efc1`
- Date: 2026-12-15
- Chrome version: 156.0.8078.79
- Node version: v24.11.0 (npm 11.6.1)
- `package-lock.json` SHA-256: `77fac6d10adeb9894b198d6d567a39dea6b3c288c33056d32051e6874e6541be`
- Install: `npm ci` added 674 packages. It reported an `EBADENGINE` warning for `react-lottie@1.2.4` (declares npm ^3; not a build failure) and deprecation warnings for transitive packages. It also reported 23 vulnerabilities (1 critical, 11 high, 11 moderate). These are not measured here and were not fixed. Running `npm audit fix` would change the lock file and invalidate this baseline.
- Build: `npm run build` (Next.js 16.5.1, Turbopack) compiled successfully and generated static routes `/` and `/_not-found` into `out/`. Type checking was skipped by the build (`ignoreBuildErrors`), so run `npx tsc --noEmit` separately.

## Final (Stage 7)

| Measure | Mobile (median of 3) | Desktop (median of 3) | Target |
|---|---|---|---|
| Performance | _not yet measured_ | _not yet measured_ | 85 |
| Accessibility | _not yet measured_ | _not yet measured_ | 85 |
| Best Practices | _not yet measured_ | _not yet measured_ | 85 |
| SEO | _not yet measured_ | _not yet measured_ | 85 |

- axe serious / critical violations: _not yet measured_ (target: 0)
- Commit hash: _not yet recorded_
- Date: _not yet recorded_

## Improvements

_To be filled in during Stage 7: one line per change, with the reason._

### Interim measurement after the globe change (2026-12-16, not final)

- Change: `GridGlobe` renders the globe only when it's near the viewport (see Decision log).
- Lighthouse on the rebuilt `out/`, page cleared before each run (reported by the user; the tutor did not run these): desktop LCP 2.1 s, desktop Performance score 90. Mobile figures are in the bullets below.
- Baseline for comparison: LCP 27.1 s (mobile), Performance 44 (mobile), 68 (desktop).
- `npx tsc --noEmit`: no output (passes).
- Mobile Total Blocking Time: 330 ms on every mobile run (median 330 ms), as reported by the user.
- Mobile LCP, one set of three runs (confirmed by the user): 8.9 s, 13.4 s, 15.1 s. **Median 13.4 s** (range 6.2 s, so the result is unstable across runs).
- Mobile Performance score for the same set: 66 (as reported above; the per-run scores were not sent, so the median score is not yet verified).
- Mobile LCP is still above 4 s, which Google classes as poor. The remaining mobile work is not yet diagnosed.

### Interim measurement after the MovingBorder change (2026-12-16, not final)

- Change: `components/ui/MovingBorder.tsx` runs the border animation only while its element is on screen (`IntersectionObserver` sets a ref; the frame callback returns early when hidden). `npx tsc --noEmit` passes.
- Three runs per device, page cleared before each run, reported by the user (the tutor did not run these):

| Measure | Mobile (runs; median) | Desktop (runs; median) |
|---|---|---|
| Performance | 73, 73, 73; **73** | 88, 94, 88; **88** |
| LCP | 15.4 s, 11.9 s, 15.2 s; **15.2 s** | 2.3 s, 1.6 s, 2.3 s; **2.3 s** |
| Total Blocking Time | 120 ms, 170 ms, 100 ms; **120 ms** | 0, 0, 0 ms; **0 ms** |
| CLS | 0 | 0 |

- LCP element in one mobile run: a paragraph in the Hero (`p.text-center.md:tracking-wider.mb-4...`), element render delay 190 ms. The element changed from the headline seen earlier. The breakdown total for that run was not reported.
- Comparison with the previous interim result (globe change only): mobile Total Blocking Time fell from 330 ms to 120 ms and mobile Performance rose from 66 to 73. Mobile LCP median rose from 13.4 s to 15.2 s, which is within the earlier spread (8.9 s to 15.1 s), so it does not show a clear change. Desktop LCP (2.1 s to 2.3 s) and score (90 to 88) are also within noise.
- Conclusion so far: the border change reduced main-thread blocking on mobile. It did not clearly reduce mobile LCP. The LCP problem is still open.

### Interim measurement after the confetti change (2026-12-16, not final)

- Change: `components/ui/BentoGrid.tsx` no longer imports `confetti.json` statically. The file loads when the copy button is clicked (dynamic `import()`). The confetti still loops after a click, as it did before.
- Three runs per device, page cleared before each run, reported by the user (the tutor did not run these). Speed Index for the second desktop run was not reported.

| Measure | Mobile (runs; median) | Desktop (runs; median) |
|---|---|---|
| Performance | 70, 68, 73; **70** | 94, 95, 94; **94** |
| LCP | 9.2 s, 9.2 s, 9.2 s; **9.2 s** | 1.6 s, 1.6 s, 1.6 s; **1.6 s** |
| Total Blocking Time | 250, 330, 130 ms; **250 ms** | 20, 10, 10 ms; **10 ms** |
| CLS | 0 | 0 |

- Compared with the previous interim result (median of three): mobile LCP fell from 15.2 s to 9.2 s, and the three mobile LCP values are now consistent, where before they ranged from 11.9 s to 15.4 s. Mobile Performance median is 70, slightly below the previous 73 (the earlier three runs were all 73, while these vary from 68 to 73). Desktop LCP is now 1.6 s, within the "good" range.
- This is the only code change since the last interim result, so the LCP improvement is likely from it. That is not yet proven by a separate test.
- Mobile Performance (70) is still below the 85 target, and mobile LCP (9.2 s) is still above the 4 s "poor" line. The Hero animation design sets part of that floor (see Decision log).

### Interim measurement after the image change (2026-12-17, not final)

- Change: `public/client.png` and `public/bg.png` converted to WebP (`client.webp` 127,167 → 32,878 bytes; `bg.webp` 84,996 → 38,118 bytes). `data/index.ts` and `components/RecentProjects.tsx` now use the WebP files. The client card in `components/ui/BentoGrid.tsx` gets `width={800}` and `height={450}`, and the class string `"object-cover, object-center"` was corrected to `"object-cover object-center"`. No JavaScript was changed.
- Mobile runs, page cleared before each run, reported by the user (the tutor did not run these). Performance and LCP were reported for the first three runs; TBT was reported for six runs in total.

| Measure | Mobile (runs; median) | Previous interim (confetti), for comparison |
|---|---|---|
| Performance | 64, 70, 68; **68** | 70 (median) |
| LCP | 8.5 s, 8.5 s, 8.5 s; **8.5 s** | 9.2 s (median) |
| Total Blocking Time | 250, 370, 450, 450, 470, 490 ms; **450 ms** | 250 ms (median of 250, 330, 130) |
| CLS | 0 | 0 |

- LCP fell by about 0.7 s, and all three runs agree.
- Performance median is 68, down from 70. This is within the run-to-run spread seen so far.
- **TBT rose.** The median went from 250 ms to 450 ms, and the six new values are higher than most of the confetti runs. The cause is not known. The image change does not add JavaScript, so the tutor does not expect it to cause this, but that has not been tested. The user's view is that the image change is a good change and should not be the cause.
- Open question: were these runs done in a window with browser extensions off? Extensions can add main-thread work and inflate TBT. This has not been checked.
