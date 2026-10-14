# Construction site handover

The site can serve as a portfolio demo or a construction company's website. The current content is a demo: illustrative photos are not evidence of completed Bhagwandas & Sons projects. Project locations and scales are explicitly labelled samples. Real phone, WhatsApp, address and opening hours remain unset until the owner supplies them. Separate `demoContact` examples show a sample office and business hours in English and Hindi only while `mode: "demo"`; they never create phone or map links.

## The ten-minute configuration pass

This is a short editing checklist once the owner has supplied approved copy, photos and credentials. Domain verification, provider account setup and receiving approvals can take longer.

1. Open `src/config/site.config.ts`. Set the brand name, suffix, short code, established year and logo path. Update the Hindi brand name too. The year and contact values are shared, so they do not need separate English and Hindi edits.
2. Add the owner's verified `contact.email`, `phone`, `whatsappNumber`, `address`, `googleMapsUrl`, `businessHours` and any registration text. Keep unavailable fields `null`; do not substitute sample business details. Phone should include its country code. WhatsApp uses country code plus digits, without `+`, spaces or punctuation. The Maps URL should point to the real office. Review the contact drawer, footer and both languages after editing.
3. Replace photos through the [image inbox guide](../raw-images/README.md). Edit each matching project's title, alt text and optional `spec` fields in `src/lib/fallbackContent.ts`. Replace the bundled sample locations and scales with verified details, or remove unavailable fields; empty project fields are omitted from the display. Mark actual, owner-approved projects `isConcept: false`; keep illustrative studies labelled as concepts. Set `mode: "client"` only when the demo content and company claims have been reviewed. Client mode hides `demoContact` examples automatically.
4. Replace `public/company-profile.pdf` with the owner's approved brochure, or update `contact.brochurePdfUrl` to another public PDF path. The bundled PDF is a **sample**. Set `contact.brochureIsSample: false` only after replacing it. Check its download from the site and command palette.
5. Set `credits.showDeveloperCredit` as agreed with the client. The current developer name and portfolio link live together in `credits`; changing company branding does not require changing these.
6. Configure contact delivery using [the integration guide](INTEGRATIONS.md). Add `RESEND_API_KEY` as a Cloudflare runtime secret, plus `CONTACT_FROM_EMAIL` for a Resend-verified sender and `CONTACT_TO_EMAIL` for the actual recipient. The API defaults to the email in `siteConfig`, but an explicit runtime `CONTACT_TO_EMAIL` overrides it; update or remove a previous client's override during handover. Never put provider secrets in `site.config.ts`, `NEXT_PUBLIC_` variables or Git.
7. Build, preview and use the checks below. Redeploy, then submit one real test enquiry and verify it arrives at the owner's inbox. An on-screen success means the provider accepted the request; inbox delivery must also be checked.

## Images and editable project content

`npm run optimize-images` uses Sharp to create the fixed five-width WebP sets consumed by the Cloudflare image loader. It also updates the source WebPs imported by Next, so a rebuild refreshes their blur placeholders. This avoids needing a runtime image server on the free static deployment. Do not manually rename generated files or add a new photo slot without updating the loader and image map.

Bundled projects and process copy are editable in `src/lib/fallbackContent.ts`. Optional [Sanity setup](../cms/sanity/README.md) lets the owner edit the published content in a CMS. CMS setup is not required; no CMS account is connected by default. Set build-time `SANITY_PROJECT_ID` and `SANITY_DATASET` only after creating the public dataset and publishing the expected content. CMS edits require a new build, optionally triggered by a private deploy hook. Failed or incomplete CMS content falls back to the bundled collection.

The three detailed concept stories are authored in `src/lib/projectStories.ts` with English/Hindi copy, original schematic plans, stage descriptions and illustrative material choices. They are statically generated at `/projects/from-the-ground-up`, `/projects/every-line-matters` and `/projects/spaces-considered`. The gallery links only exact bundled concepts; verified projects and unrelated CMS items cannot inherit sample stories. Changing a bundled title/image requires updating its story identity too. Create approved real project narratives separately before converting this to a client portfolio.

`MaterialLibrary.tsx` contains bilingual illustrative texture/applications copy. `SignatureStructure.tsx` contains the blueprint/frame/facade concept and stage controls. These procedural illustrations need no external assets. The bundled homepage and stories are bilingual; translate custom CMS content with owner approval rather than replacing it with bundled Hindi text.

## Free Cloudflare Pages deployment

Connect this GitHub repository to a Pages project. Use these settings:

- Root directory: `bhagwandas-site`.
- Build command: `npm run build:cloudflare`.
- Output directory: `out`.
- Node version: `22` via `NODE_VERSION`.
- Production branch: the branch containing the approved handover commit. Current feature work is on `codex/site-usability-performance`.

The build exports the frontend and excludes the oversized decorative logo movie from `out`; the source video remains in the repository. Keep `functions/` alongside the app and deploy through the Git-connected Pages build so `/api/contact` is included. Uploading only `out/` produces a static site without the email Function. Provider and Cloudflare free-tier quotas still apply; this is not a promise of unlimited email or traffic.

For a new client, use their own Cloudflare project/domain and provider account, or explicitly agree who owns and maintains them. Keep private credentials and deploy-hook URLs out of shared documentation.

## Final acceptance checks

From `bhagwandas-site/`:

```sh
npm ci
npm run optimize-images -- --check
npm run lint
npm test
npm run build:cloudflare
npm run preview:static
```

Check a narrow phone, a tablet, desktop and short landscape view. Open and close the menu and inquiry drawer, navigate by keyboard, switch English/Hindi and dark/light, try Ctrl/⌘K, pause and resume motion, and verify there is no horizontal scrolling. Open each project story, refresh its URL directly, select construction stages and materials, and try the story enquiry CTA. Review every project crop, alt text and business claim. Confirm brochure download, developer link, contact validation and configured phone/WhatsApp links. Leave contact channels hidden when their details are unset. Run `npm run check:contact` for local setup syntax; it cannot verify Cloudflare runtime secrets or actual inbox delivery.

A plain static preview and `npm run dev` do not run Pages Functions. Follow `docs/INTEGRATIONS.md` to test the Function locally with Wrangler, then verify delivery on the real deployment. Without a configured email provider, the form keeps the enquiry and offers the email-draft fallback rather than claiming it was sent.

Lighthouse reports in `docs/performance/` describe the recorded build and test conditions. Rerun performance checks after changing photography, videos, fonts or integrations; do not present the old numbers as measurements of a different client site.

Review `siteConfig.content` for the client's actual history and business description. Its `{brandName}`, `{fullName}` and `{establishedYear}` tokens update from the shared branding fields.
