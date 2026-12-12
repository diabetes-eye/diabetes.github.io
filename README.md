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

## Website imagery

The fundus imaging workstation and the clear and blurred images used by the
image-quality walkthrough were generated with the built-in ImageGen tool.
The DR Clinic import and sync screenshots are from the HealthMind brochure.

- [`clinic.webp`](public/brand/clinic.webp) — Use case: photorealistic-natural. Website hero image for a diabetic retinopathy screening research project. Create a landscape editorial photograph of a modern retinal imaging exam station in a quiet ophthalmology clinic. A recognizable compact white tabletop fundus camera with black optical aperture and chin rest is the primary subject on the left-center, side three-quarter view. A subtle amber circular fundus photograph on the monitor at right gives context. Calm daylight, slate and desaturated sea-green interior, refined premium healthcare photography, realistic proportions. No patient, no faces, no typography or readable screens, no logos, no watermark. Wide 3:2 composition, centered focal area suitable for responsive cropping.
- [`fundus.webp`](public/brand/fundus.webp) — Use case: scientific-educational. Create one synthetic color fundus image for a clearly labeled web research walkthrough. Square canvas, one large complete circular illuminated retina on an opaque almost-black navy surround, centered and occupying about 87 percent of the square. Resemble a macula-centered retinal camera view with warm red-orange retinal tissue, a restrained lighter optic disc offset to the right, and fine natural branching retinal vessels. A sharp, evenly exposed educational illustration based on anatomy, independent of any real patient photograph. Make it visually rich and readable at 320 pixels. No diagram labels, overlays, heatmaps, border, letters, logos, or watermark.
- [`retake.webp`](public/brand/retake.webp) — Use case: scientific-educational. Create one synthetic color fundus image illustrating a failed image-quality check in a clearly labeled browser research walkthrough. Square canvas, one complete circular orange-red retinal field centered at about 87 percent of canvas on nearly black navy, realistic retinal camera field. Intentionally strongly out of focus with slightly uneven illumination, low-detail blurred outlines of optic disc and blood vessels, visually plausible blur from a fundus camera. Same restrained photographic rendering as an original educational retinal image. No text, overlays, heatmap, border, logos, watermark, or real patient material.

## Deploy

Push to `main`; `.github/workflows/deploy.yml` builds and publishes to GitHub Pages
(**Settings → Pages → Source: GitHub Actions**). Served at
`https://diabetes-eye.github.io/diabetes.github.io/`.
