# Timeless Grass & Greens

Installation website for Timeless Grass & Greens, built with Astro and GSAP. Astro generates static HTML for Netlify; pages do not depend on client-side JavaScript for their content.

## Local development

Use Node 24, matching `netlify.toml`. Astro requires Node 22.23.4 or newer.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Development previews keep estimate answers local and display an explicit preview message instead of submitting a lead.

## Build and verify

```sh
npm run check
npm run build
npx playwright install chromium
npm test
```

`npm test` runs TypeScript checks, publication/territory tests, an isolated fixture build, the full production build and desktop/mobile browser tests. Rendering fixtures cover unpublished records and compact pages with empty FAQs without changing working content. Every test POST is intercepted locally. These tests verify the form experience, not Netlify notification delivery.

`npm run preview -- --host 127.0.0.1` serves the generated `dist` directory. A static preview does not provide Netlify Forms processing.

## Content publication

Town, regional-service and blog records use `status: draft`, `review` or `published`. Missing status defaults to draft. All three states require the full collection schema; keep incomplete briefs in `plans/`. Only published records generate pages, hub links, sitemap entries and Markdown copies.

New locality pages also need approved service territory and sourced, distinct customer value. Territory eligibility is in `src/data/service-territory.mjs`; research is in `src/data/cities/`, `src/data/local-evidence.json` and `src/data/local-evidence/`. There is no minimum word count. A page should answer the buyer's question, explain the relevant project choices and offer a clear next step; remove repetition while preserving useful detail. Build checks catch missing sources, unsupported numeric claims, repeated text, conflicting routes and broken/orphan links; editorial review still determines whether a page is useful. For an optional short-page review list, run `python3 scripts/check-links.py dist --min-words 600`; length warnings alone never fail the check.

Articles and guides offer an estimate after the short answer as well as at the end. An article about a single service carries that service into the estimate form; readers can change it with Back. Keep the offer distinct from the factual answer and preserve the full reading/navigation path.

Reading pages share a text-and-contents grid. `ReadingContents.astro` keeps heading links beside desktop articles and in a native disclosure on phones; it remains open without JavaScript. Article and guide headings stay visible during scrolling and anchor jumps. Checklist lists and scrollable comparison tables use semantic HTML and the existing palette.

The build reports the current page and indexable-page counts. Published articles with a future publication date remain private until that date. The Grand Strand research and expansion queue are in `plans/seo-aeo/` in the original source checkout.

## Hosting and release checks

Netlify builds with `npm run build` and publishes `dist`. A push to `main` triggers deployment. This completion pass is local; nothing was pushed or deployed.

The installation canonical is configured as `https://www.timelessgrass.com`. Before a release, verify the built canonical, representative live routes and the publishing workflow. Netlify form detection, the notification recipient and receipt of an approved test lead require their own account-level check. Local mock submission success does not establish delivery.

## Dependency maintenance

The December 10, 2026 local maintenance pass upgrades Astro 5.18.2 to 7.5.0 and declares the source checker's `js-yaml` dependency directly. The final lockfile audit reports zero findings after the scoped SVG selector-parser patch below. No forced Astro downgrade was used. Re-run the audit after future dependency updates.

This project serves static output and builds checked-in images. The audit is a dependency inventory, not evidence of an active compromise or a completed application security review. Preserve source, business copy, images, form fields, routing and tracking when verifying upgrades. The private December 10 release evidence is stored in Brian-Richmond/Records/full-sweep-2026-12-10/timeless. Nothing from that pass is pushed until Ty reviews it.

## SVG build dependency patch

The scoped npm override pins `css-what` to `8.1.0` below `svgo`. This addresses the selector parser advisories without downgrading Astro. Keep the checked-in lockfile and supported Node version. Remove the override when upstream accepts the patched version, then rerun the build and tests before release.

## Weekly publication recovery

The weekly workflow catches missed articles since `blog/PUBLISHED.md` began, skipping posts already logged and all future or draft content. A first run without a journal keeps the last-seven-days window. `npm run test:publication` checks both public-build behavior and missed-post recovery. A successful local build is not proof of publication; the workflow checks each released URL after its push.

The weekly selector also verifies the latest journal batch with `--verify-live`, even after more than seven days. A journal entry records the deploy request, not proof that deployment succeeded. Missing or redirected articles are retried with an empty rebuild-trigger commit when needed; unavailable verification fails explicitly. A verified quiet week does not trigger a build.
