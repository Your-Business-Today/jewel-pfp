# Jewel PFP

The website for **Jewel Passive Fire Protection Ltd** at https://www.jewelpfp.co.uk, built with SvelteKit 2, Svelte 5 and Tailwind CSS v3 and deployed on Vercel (`@sveltejs/adapter-vercel`). It replaced the Wix site in October 2026.

The repository's own conventions, the domain notes and the environment variables are in [`PROJECT.md`](PROJECT.md); how work is done here is in [`CLAUDE.md`](CLAUDE.md).

## Stack

- **SvelteKit 2** / **Svelte 5** (runes)
- **Tailwind CSS v3**, with the JPFP brand tokens in `tailwind.config.js`
- **Vercel adapter** for deployment
- **Supabase** for the admin section: the page text, services, accreditations, documents and enquiries
- **Resend** for the enquiry email
- JavaScript with JSDoc type-checking (`jsconfig.json`)

## Local development

```bash
npm ci
npm run dev          # http://localhost:5173
```

Other scripts:

```bash
npm run build        # production build
npm run preview      # preview the production build locally
npm run check        # type / svelte checks
```

Without the Supabase variables the site runs on the built-in content in `src/lib/`, and with neither Supabase nor Resend set up the contact form opens the visitor's email app instead.

## Project structure

```
src/
  app.html                 # page shell
  app.css                  # Tailwind entry
  hooks.server.js          # book.jewelpfp.co.uk redirect, admin guard
  routes/
    +layout.svelte         # header / footer / nav
    +error.svelte          # not found and error page
    +page.svelte           # home page
    services/              # services
    contact/               # contact details and the enquiry form
    book/                  # £99 survey booking, terms, thank-you hand-off to the portal
    privacy/               # privacy notice
    door-explainer/        # draft door set explainer, noindex, awaiting Stuart's sign-off
    admin/                 # staff sign-in, content editing, enquiries
  lib/
    services.js            # built-in services, accreditations and contact details
    content/               # built-in page text and documents, field limits
    booking/               # booking page data and the portal hand-off
    privacy/               # built-in privacy notice
    server/                # Supabase, admin session, content stores
    components/            # page components, by area
supabase/migrations/       # schema, run by GitHub on merge to main
static/                    # logo, favicon, robots.txt, sitemap.xml
```

## Editing content

Staff edit the page text, services, accreditations, contact details, the booking page, the booking terms and the privacy notice at `/admin`. What they have not changed falls back to the built-in content in `src/lib/`, which is where a developer changes the defaults.

## Deploying

Vercel deploys a preview for every pull request and production from `main`. Pull requests go into `staging`, which is promoted to `main` at the project's deploy time. Migrations in `supabase/migrations/` run on the live database when they reach `main`.

<!-- code-quality:start -->
## Code quality

<table><tr><td align="center">
<strong>Code quality score</strong><h2>100.0%</h2>
<sub>measured 2026-12-07 · project-process kit 1.61.0</sub>
</td></tr></table>

411 files · tooling 126 · shared 106 · frontend 83 · backend 40 · tests 21 · docs 18 · infrastructure 13 · database 3 · api 1

<details>
<summary><strong>How the 100.0% is made up</strong></summary>

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **100.0%** | **60** | |
| Files over the line limit | 0 in 224 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 268 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 146 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0 | 100.0% | 8 | 20 |
| Explanatory comment lines | 0 in 7.13 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 0 in 7.13 thousand lines | 100.0% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 323 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 7.13 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 7.13 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 268 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 13 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 146 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 146 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 268 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **not measured** | **0** | |
| Markup written by hand where a widget should be | not measured | not measured | — | 50% of widget slots |
| **Input validation** | | **not measured** | **0** | |
| Doors that write without checking their input against the columns | not measured | not measured | — | 50% of write doors |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

</details>

<details>
<summary><strong>The repository by area: 411 files</strong></summary>

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| tooling | 126 | 0 | 0 |
| shared | 106 | 106 | 3,347 |
| frontend | 83 | 77 | 2,404 |
| backend | 40 | 40 | 1,374 |
| tests | 21 | 0 | 0 |
| docs | 18 | 0 | 0 |
| infrastructure | 13 | 0 | 0 |
| database | 3 | 0 | 0 |
| api | 1 | 1 | 10 |
| **whole repository** | **411** | **224** | **7,135** |

</details>

<details>
<summary><strong>The refactoring plan: 0 steps, in order</strong></summary>

Nothing is left to refactor: every figure is at zero.

</details>

<!-- code-quality:end -->
