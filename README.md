<div align="center">

<img src="bhagwandas-site/public/brand-logo.webp" alt="Bhagwandas & Sons monogram" width="76" />

# Bhagwandas & Sons Construction

**An interactive architecture and construction website, built with Next.js and TypeScript.**

A bilingual, responsive web experience that translates architectural drawings, construction processes and material studies into an accessible digital portfolio.

[Explore the live demo](https://construction-817.pages.dev/) · [Developer portfolio](https://krish-portfolio-one.vercel.app/) · [Engineering case study](PROJECT_GUIDE.md)

</div>

![Mobile walkthrough showing the blueprint, navigation and construction process](bhagwandas-site/docs/demo.gif)

> **Portfolio demonstration:** The project includes illustrative concept studies, sample business information and reference imagery. They are not claims of completed construction work. The live demo may be on an earlier deployment than this source.

## What makes it different

| Experience | Implementation |
| --- | --- |
| Interactive architectural storytelling | Blueprint-to-structure-to-facade scenes, adjustable daylight and material interactions |
| Accessible navigation | Keyboard-friendly controls, focus management, reduced-motion support and a command palette (Ctrl/⌘ + K) |
| Responsive delivery | Optimized WebP variants, lazy-loaded enhancements, mobile-specific layouts and no background video on mobile |
| Bilingual experience | English/Hindi content, light/dark appearance and persisted preferences |
| Project inquiry flow | Validated phone-led form, preserved drafts, explicit email fallback and optional server-side delivery |
| Extensible content | Typed site configuration, bundled concept stories and optional Sanity CMS |

## Engineering

| Layer | Technologies |
| --- | --- |
| Application | Next.js 16 (App Router), React 19, TypeScript |
| Motion & UI | GSAP / ScrollTrigger, Framer Motion, Lenis, CSS Modules, Tailwind CSS |
| Forms | React Hook Form, Zod |
| Content & delivery | Optional Sanity CMS, Cloudflare Pages Functions, optional Resend |
| Quality | ESLint, Node test runner via tsx, Lighthouse, Sharp image validation |

```mermaid
flowchart LR
    A["Next.js / React UI"] --> B["Typed content layer"]
    B --> C["Bundled content"]
    B -. optional .-> D["Sanity CMS"]
    A --> E["Validated inquiry"]
    E --> F["Cloudflare Pages Function"]
    F -. optional .-> G["Resend"]
    E --> H["Email-draft fallback"]
```

The static deployment keeps page traffic separate from the inquiry endpoint. No CMS or email provider credentials are needed to explore the demo.

## Measured quality

Historical Lighthouse 13.5 lab measurements, using a local production static export on **15 October 2026**:

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 89/100 | 97/100 |
| Accessibility | 100/100 | 100/100 |
| Best practices | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |
| Largest Contentful Paint | 3.8 s | 0.9 s |
| Cumulative Layout Shift | 0 | &lt;0.001 |

[Mobile evidence](bhagwandas-site/docs/performance/stories-mobile.html) · [Desktop evidence](bhagwandas-site/docs/performance/stories-desktop.html) · [Full audit history](bhagwandas-site/docs/performance/README.md)

A later accessibility-only audit on 24 October recorded 100 for the default homepage with dialogs closed. These are historical lab results, not current live-site scores or accessibility certification. Mobile LCP remains an improvement opportunity.

## Run locally

**Prerequisites:** Git and Node.js 22 with npm.

```bash
git clone https://github.com/krishdod/bsconstruction.git
cd bsconstruction/bhagwandas-site
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Optional configuration is documented in [`.env.example`](bhagwandas-site/.env.example); bundled content works without credentials.

### Validate and build

Run these commands from `bhagwandas-site/`:

```bash
npm run lint
npm test
npm run optimize-images -- --check
npm run build
```

For the Cloudflare static export:

```bash
npm run build:cloudflare
npm run preview:static
```

Preview at [http://localhost:3004](http://localhost:3004). Local static preview does not execute Cloudflare Functions. Tests mock external providers; they do not send real enquiries.

## Project structure

```text
bhagwandas-site/
├── src/
│   ├── app/           # App Router pages and project stories
│   ├── components/    # Interactive UI and animation
│   ├── config/        # Brand, content and contact settings
│   └── lib/           # Content, images and validation
├── functions/api/     # Cloudflare contact endpoint
├── cms/sanity/        # Optional CMS schema
├── public/            # Media and responsive WebP assets
├── scripts/          # Build, preview and image tools
├── tests/            # Contact and content tests
└── docs/             # Audit reports, handover, integrations
```

The root HTML, CSS, JavaScript and video are retained as the original static prototype. The maintained application is under `bhagwandas-site/`.

## Deploy and customize

| Target | Root directory | Build command | Output |
| --- | --- | --- | --- |
| Vercel / standard Next.js | `bhagwandas-site` | `npm run build` | Next.js default |
| Cloudflare Pages | `bhagwandas-site` | `npm run build:cloudflare` | `out` |

Use Node.js 22 for both. The email endpoint is implemented for Cloudflare Pages; standard Next.js hosting uses the fallback unless an equivalent backend is added.

- [Engineering case study and feature details](PROJECT_GUIDE.md)
- [Business configuration & client handover](bhagwandas-site/docs/HANDOVER.md)
- [Contact delivery and CMS integrations](bhagwandas-site/docs/INTEGRATIONS.md)
- [Quality review](bhagwandas-site/docs/QUALITY_REVIEW.md)
- [Responsive QA](bhagwandas-site/RESPONSIVE_QA.md)
- [Contribution guide](CONTRIBUTING.md)

![Project inquiry drawer walkthrough](bhagwandas-site/docs/project-inquiry.gif)

## Credits and usage

Developer credit: **[Krish Dodiya](https://github.com/krishdod)** · [Portfolio](https://krish-portfolio-one.vercel.app/)

Reference photography is credited in [IMAGE_CREDITS.md](IMAGE_CREDITS.md). No repository-wide open-source license has been selected; public access does not by itself grant permission to redistribute or rebrand the project or its assets.
