# Bhagwandas & Sons Construction

A cinematic construction website built around drawings, materials and the process of bringing a building to life.

**[Live site](https://construction-817.pages.dev/)** · **[Developer: Krish](https://krish-portfolio-one.vercel.app/)**

The live host may show an earlier deployment than the checked-out source. See [README.md](README.md) for the current repository entry point.

![Mobile blueprint, navigation and process walkthrough](bhagwandas-site/docs/demo.gif)

## The goal

Make a construction brand feel distinctive on a phone as well as a desktop, while keeping content readable, navigation usable and deployment affordable. The performance goal is minimal layout shift and responsive image delivery, with motion that respects visitor preferences.

## The experience

- An architectural field-journal opening: oversized “Vision. Made real.” typography, an animated isometric drawing and a direct invitation to play with light.
- A photographic capabilities index. Choose a service to explore its materials and approach, then carry that selection into the enquiry drawer.
- An interactive daylight studio: move a native slider or choose Morning, Midday and Evening to change the sun, shadows, facade and glazing. The desktop drawing stays beside the controls; short phone screens use a compact view. This is an artistic study, not a site-specific solar simulation.
- A larger brand mark and hero navigation that folds into one fixed menu control as you scroll.
- Phone blueprint drawing and construction scan details. A consistent building illustration moves from blueprint to structural frame to a finished facade, with touch stage controls and replay. Desktop adds layered project scenes and a larger process sequence.
- GSAP scroll cameras and parallax, with Framer Motion staggered process details. Moving text and desktop video have working pause/resume controls.
- An interactive photograph/drawing comparison and a tactile concrete, steel, timber and stone material library with keyboard/touch selection.
- Three detailed concept stories with original schematic plans, construction stages and material decisions. All sample work and reference imagery stays explicitly illustrative.
- Persisted dark/light appearance and English/Hindi throughout the bundled homepage, stories and inquiry drawer. Custom CMS copy keeps its original English language tag until approved translations are supplied.
- Search and quick actions through **Ctrl+K / ⌘K**, or the search button inside the phone menu. Navigate to sections, change theme or switch language.
- A desktop pointer that expands over interactive content. Touch and reduced-motion views retain native controls.
- A slide-over project inquiry drawer with service pills, phone-led enquiries, area/budget fields, clear delivery status and an explicit email-draft fallback. WhatsApp drafts become available when a verified business number is configured.
- A footer developer credit linking to Krish's main portfolio.

## Stack

Next.js 16 App Router · React 19 · TypeScript · GSAP / ScrollTrigger · Framer Motion · Lenis (large screens) · CSS Modules / CSS variables · Tailwind 4 base · cmdk · React Hook Form · Zod · Cloudflare Pages Functions · optional Sanity / Resend.

`next/image` reserves image space and uses blur-up placeholders. Cloudflare receives committed WebP variants through a custom responsive loader; normal Next.js hosting uses its server optimizer. Sanity images use its image CDN. Mobile skips the background video to avoid unnecessary download and playback costs.

The inquiry form and command palette download on first use. Lenis loads only for large screens with a fine pointer. Phone scroll effects load on interaction; process GSAP enhancements load near their section. The blueprint/facade and material controls use native browser features without an animation-library download. Static content remains readable before enhancement code arrives.

## Commercial handover

Business identity, contact details, English/Hindi branding, company copy, brochure link and developer credit live in [`site.config.ts`](bhagwandas-site/src/config/site.config.ts). Update the config for another firm without searching through the components. Phone, WhatsApp, address, maps, hours and registration deliberately remain unset until verified details are supplied.

Hero, service and conversation CTAs open the accessible project inquiry drawer. A service card preselects its service without erasing an existing draft. The drawer supports keyboard dismissal, focus return, phone-sized screens and English/Hindi validation. The inquiry requires name, phone and a message; email, location, area and budget are optional.

Project cards expose Location, Scope, Scale and Status. Current photographs are labelled illustrative studies, with explicitly labelled sample locations and scales. Missing metadata in CMS projects is omitted. Approved projects can be entered through the bundled content layer or optional Sanity CMS.

Bundled concept cards open statically generated `/projects/…` stories. Edit their English/Hindi narratives in [`projectStories.ts`](bhagwandas-site/src/lib/projectStories.ts). Only exact bundled concept identities get these sample-story links; verified or unrelated CMS projects never inherit invented narratives. Plans and axonometric diagrams are original illustrations, not construction documents or evidence of completed work.

A **[two-page sample company profile](bhagwandas-site/public/company-profile.pdf)** is available from About, Contact and command-palette quick actions. Replace it with the client's approved PDF before handover. Direct phone and Google Maps links appear once their verified configuration is supplied. Demo mode shows separate, labelled sample office and business hours; client mode hides these examples and omits missing fields. Real contact settings remain unset.

[Client handover guide](bhagwandas-site/docs/HANDOVER.md) · [Photo replacement guide](bhagwandas-site/raw-images/README.md)

The handover revision also passes a fresh [page accessibility audit](bhagwandas-site/docs/performance/handover-accessibility.json) at 100; this audit covers the default closed-drawer page. The open drawer is checked separately through keyboard and responsive browser tests.

![Project inquiry drawer walkthrough](bhagwandas-site/docs/project-inquiry.gif)

## Run it

```sh
cd bhagwandas-site
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For the static production preview:

```sh
npm run build:cloudflare
npm run preview:static
```

Open [localhost:3004](http://localhost:3004). This preview applies gzip and asset cache headers; it does not execute Cloudflare Functions. `npm run build` and `npm start` are also supported for standard Next.js hosting.

## Free Cloudflare Pages deployment

Import the GitHub repository as a **Pages** project with:

- Production branch: `main` (or the branch containing the approved release).
- Root directory: **`bhagwandas-site`**. The repository root has no `package.json`.
- Framework: Next.js Static HTML Export.
- Build command: **`npm run build:cloudflare`**.
- Output directory: **`out`**.
- Build variable: `NODE_VERSION=22`.

Deploy through the Git-connected project so Cloudflare includes the `functions/` directory alongside the export. Static traffic stays static; only `/api/contact` invokes a Function. The build checks Pages' 25 MiB asset limit and excludes the unused oversized logo video from the generated upload. Source media stays intact.

For an alternative Vercel deployment, keep `bhagwandas-site` as the root and `npm run build` as the build command. The email backend in this change targets Cloudflare Pages Functions; standard Next.js development or Vercel hosting uses the form's fallback until an equivalent backend is provided.

## Editable content and email

**Ready to connect; no provider account or secret is included.**

Projects and process stages come from the shared content layer. Set `SANITY_PROJECT_ID` and `SANITY_DATASET` to fetch published content during deployment. Without configuration, valid bundled content is used. Updates require a rebuild, optionally through a publish webhook. [Sanity setup and Studio schemas](bhagwandas-site/cms/sanity/README.md).

For email, set runtime secrets `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` using a verified Resend sender. The server-owned recipient defaults to the contact email in `site.config.ts`; `CONTACT_TO_EMAIL` can override it. Without those settings, no email is sent and the form offers an email draft. A success notice appears only after provider acceptance. [Complete integration instructions](bhagwandas-site/docs/INTEGRATIONS.md).

`npm run check:contact` checks local configuration syntax without sending email or displaying secrets. Provider account/domain setup and an actual inbox delivery check remain pending.

## Measured quality


### Story and materials revision - 2026-10-15

The completed revision was measured against the same local production preview and Lighthouse presets. The [before-change mobile audit](bhagwandas-site/docs/performance/before-stories-mobile.json) records commit `b5775fc`; the reports below cover the story/material/loading revision in this branch.

- **Mobile:** Performance 89 · Accessibility 100 · Best practices 100 · SEO 100. LCP 3.8 s, total blocking time 36 ms, CLS 0.
- **Desktop:** Performance 97 · Accessibility 100 · Best practices 100 · SEO 100. LCP 0.9 s, total blocking time 37 ms, CLS below 0.001.

Mobile performance improved from 82 to 89, with 20% less data transferred during the audit. These are lab snapshots, not physical-device or real-user measurements. Mobile LCP remains above the 2.5 s target, so further font/rendering work is still useful.

[Current mobile report](bhagwandas-site/docs/performance/stories-mobile.html) · [Current desktop report](bhagwandas-site/docs/performance/stories-desktop.html) · [Project-story accessibility audit](bhagwandas-site/docs/performance/project-story-accessibility.json). Raw JSON sits beside each report.


### Earlier baseline

Baseline Lighthouse 13.5 audits on 2026-10-14 (commit `da932f0`, before the commercial inquiry drawer), using a local **production static export**, gzip delivery, default dark/English settings and Chrome headless. Mobile uses Lighthouse's simulated mobile throttling; desktop uses its desktop preset. These are local lab measurements, not claims about the deployed host or every device.

- **Mobile:** Performance 82 · Accessibility 100 · Best practices 100 · SEO 100. CLS 0, LCP 4.4 s, total blocking time 90 ms.
- **Desktop:** Performance 98 · Accessibility 100 · Best practices 100 · SEO 100. CLS 0, LCP 0.9 s, total blocking time 80 ms.

![Actual Lighthouse report](bhagwandas-site/docs/performance/lighthouse-mobile.png)

[Mobile report](bhagwandas-site/docs/performance/mobile.report.html) · [Desktop report](bhagwandas-site/docs/performance/desktop.report.html) · raw JSON alongside each report. Mobile performance still has room to improve; animation/runtime and initial rendering costs remain. A 100 accessibility audit does not replace a full assistive-technology review.

Validation includes clean lint, 31 integration/schema/routing tests, both production build modes, and a successful Cloudflare Function bundle. Browser checks cover 320×568 through 1440×900, portrait/landscape, light/dark controls, Hindi on a small phone, search navigation, contact validation and the unconfigured delivery fallback. Responsive checks use Chromium viewport emulation; physical iOS/Android testing remains useful. See the [23 October quality review](bhagwandas-site/docs/QUALITY_REVIEW.md) for the latest fixes, accessibility result and dependency audit limits.

```sh
npm run lint
npm run test
```

Tests mock the email provider and CMS. They never send real enquiries. Motion has reduced-motion fallbacks, keyboard navigation, modal focus handling, touch-sized controls and ordinary document flow on phones.

## Content and assets

Gallery images are **visual studies**, not fabricated completed-project claims. Add verified project details when available. [Photography credits](IMAGE_CREDITS.md). Responsive variants are committed; after replacing a source image, drop replacement photos into the named `raw-images/` slots and run `npm run optimize-images` inside the app. Sharp generates the source WebPs and five responsive widths. Run `npm run optimize-images -- --check` to verify the image sets.

The application lives in `bhagwandas-site/`. Root `index.html`, `styles.css` and `script.js` are an earlier static prototype.
