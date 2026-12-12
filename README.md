# diabetes.github.io

Product and research website for **EyeMind**, an AI second reader for diabetic
retinopathy screening: image quality gate, referable DR grading, published
external validation, and a clinician-in-the-loop clinic workflow (including the
DR Clinic Android demo). Bilingual: English at `/`, Persian (RTL) at `/fa/`.

Static [Astro](https://astro.build) site for GitHub Pages, structured like
[DentalMind](https://dentaldetect.github.io/dentalmind.github.io/).

## Run locally

```bash
npm install
npm run dev       # http://localhost:4321/diabetes.github.io/
npm run build     # → dist/
npm run preview
```

## Where things live

| Path | What |
|---|---|
| `src/i18n/en.ts`, `src/i18n/fa.ts` | All page copy. `fa.ts` is type-checked against `en.ts`. |
| `src/data/metrics.json` | **The only source of numbers on the site** (home strip, Evidence page). Copied from the DR evaluation report. |
| `src/data/site.ts` | Repo URLs, Android release, HealthMind / DentalMind links. |
| `src/pages/[...lang]/` | Every page is generated twice: English (no prefix) and Persian (`/fa/`). |
| `src/components/home/FundusExplorer.astro` | Interactive synthetic fundus review widget. |
| `public/brand/` | Generated synthetic retinal illustrations (not real patient images). |

## Rules for content

- No number on the site without a measured source in `metrics.json`; weak results are shown too.
- Never claim regulatory clearance. Every page carries the research-prototype disclaimer.
- No real patient photographs. Hero and demo images are synthetic illustrations.

## Deploy

Push to `main`; `.github/workflows/deploy.yml` builds and publishes to GitHub Pages
(**Settings → Pages → Source: GitHub Actions**). Served at
`https://diabetes-eye.github.io/diabetes.github.io/`.
