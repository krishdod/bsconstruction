# Replace the construction photos

Drop the original photos into this folder, rename each to a supported slot below, and run these commands **from `bhagwandas-site/`**:

```sh
npm run optimize-images
npm run optimize-images -- --check
npm run build:cloudflare
npm run preview:static
```

Any subset works: eight photos replace eight slots, and untouched slots retain their current image. Use one JPEG, PNG or WebP per slot, for example `project-1.jpg`. Do not put both `project-1.jpg` and `project-1.png` here. Unknown files and folders stop the command before any current images are replaced.

## Slot names

- `hero-bg`: hero background and video fallback → `public/hero-bg.webp`.
- `project-1`: scaffold / construction comparison → `public/project-1.webp`.
- `project-2`: reinforcement / construction comparison → `public/project-2.webp`.
- `about-1`: planning image → `public/about-1.webp`.
- `about-2`: team image → `public/about-2.webp`.
- `structural-construction`: structural study → `public/imagery/structural-construction.webp`.
- `concrete-detail`: concrete study → `public/imagery/concrete-detail.webp`.
- `warm-interior`: interior study → `public/imagery/warm-interior.webp`.
- `drafting-plans`: drawing / planning study → `public/imagery/drafting-plans.webp`.
- Optional `brand-logo`: transparent company mark → `public/brand-logo.webp`.

Each photo produces a source WebP at up to 1600px wide plus files in `public/optimized/` named `<slot>-320.webp`, `-640.webp`, `-960.webp`, `-1280.webp` and `-1600.webp`. EXIF orientation is applied, metadata is stripped, aspect ratio is retained, quality is 74, and small photos are **never enlarged**. A 900px photo therefore produces a 900px file for the `-960`, `-1280` and `-1600` slots. The optional logo retains transparency and fits within 208 × 312px at quality 85.

Use sharp, well-lit originals at least 1600px wide when possible. Avoid text baked into photos. Subjects close to an edge may be cropped by the site's fixed image frames; inspect desktop and phone previews and adjust the relevant image `position` or CSS `object-position` if needed. This tool preserves the whole image and does not invent a crop.

The command only replaces the listed public assets. It does not rename site references, replace the hero video, change project text, upload anything, or modify original uploads. Clear older raw inputs yourself before a new replacement batch if you only want that batch processed. Keep private or unlicensed source photos out of Git. Commit the generated WebPs and updated project alt text; the raw folder is a working inbox, not a required deployment asset.

Stop the development server before replacing files on Windows if it is holding an image open. If another application locks a destination, the command reports the write error; close that application and rerun it.

`--check` is read-only. It checks every expected source photo and variant, WebP format, dimensions and aspect ratio, plus the logo. Next's existing static imports regenerate blur placeholders during the next build. Processing time depends on file size and the machine; no fixed three-second promise is made.
