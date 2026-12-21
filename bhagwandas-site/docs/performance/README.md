# Lighthouse evidence

### Architectural design - 2026-10-24 (India)

The [architectural design accessibility audit](architectural-design-accessibility.json) scores 100 on the production homepage, including the new capabilities selector and daylight controls. Dialogs are closed during the automated audit. Native keyboard/range controls, selected-service enquiry handoff and narrow English/Hindi layouts were checked separately. Performance was not remeasured for this design revision.

### UI review - 2026-10-23

The [new accessibility-only audit](skill-review-accessibility.json) scores 100 on the static production homepage built with Next.js 16.4.3. It covers the default page with dialogs closed; keyboard and responsive interaction checks are described in the [quality review](../QUALITY_REVIEW.md). Performance was not remeasured in this pass. The figures below remain dated historical measurements.


### Story and materials revision - 2026-10-15

The completed revision was measured against the same local production preview and Lighthouse presets. The [before-change mobile audit](before-stories-mobile.json) records commit `b5775fc`; the reports below cover the story/material/loading revision in this branch.

- **Mobile:** Performance 89 · Accessibility 100 · Best practices 100 · SEO 100. LCP 3.8 s, total blocking time 36 ms, CLS 0.
- **Desktop:** Performance 97 · Accessibility 100 · Best practices 100 · SEO 100. LCP 0.9 s, total blocking time 37 ms, CLS below 0.001.

Mobile performance improved from 82 to 89, with 20% less data transferred during the audit. These are lab snapshots, not physical-device or real-user measurements. Mobile LCP remains above the 2.5 s target, so further font/rendering work is still useful.

[Current mobile report](stories-mobile.html) · [Current desktop report](stories-desktop.html) · [Project-story accessibility audit](project-story-accessibility.json). Raw JSON sits beside each report.


### Earlier baseline

Audited on 2026-10-14 with Lighthouse 13.5 and headless Chrome against the production Cloudflare static export, served locally with gzip and cache headers by `npm run preview:static`.

- Mobile default simulated throttling: performance 82, accessibility 100, best practices 100, SEO 100. CLS 0, LCP 4.4 s, TBT 90 ms.
- Desktop preset: performance 98, accessibility 100, best practices 100, SEO 100. CLS 0, LCP 0.9 s, TBT 80 ms.

These are local lab results. Hosted network conditions, devices and server delivery change results. The raw JSON and interactive HTML are the evidence; screenshots are captured from those HTML reports.

Reproduce after `npm run build:cloudflare` and starting the static preview:

```sh
npx lighthouse http://127.0.0.1:3004/ --chrome-flags="--headless" --output=json --output=html --output-path=docs/performance/mobile
npx lighthouse http://127.0.0.1:3004/ --preset=desktop --chrome-flags="--headless" --output=json --output=html --output-path=docs/performance/desktop
```

On Windows, set `CHROME_PATH` to your Chrome installation if discovery fails. Run the audits with builds and other heavy tasks stopped. Lighthouse is a development dependency; it does not ship to visitors.

`handover-accessibility.json` records the later commercial revision's default-page accessibility audit (100). The performance figures above remain the earlier baseline from commit `da932f0`; they have not been re-labelled as measurements of the later drawer revision.
