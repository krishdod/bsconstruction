# Lighthouse evidence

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
