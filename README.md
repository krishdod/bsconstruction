# Bhagwandas & Sons Construction

The current website is the Next.js application in `bhagwandas-site/`.

## Run locally

```sh
cd bhagwandas-site
npm ci
npm run dev
```

Open http://localhost:3000. To check a production build, run `npm run build` followed by `npm start` from the same directory. Run `npm run lint` for code checks.

## Deploy

For the existing Vercel project, set the Root Directory to `bhagwandas-site`, use the Next.js framework preset, and build with `npm run build`.

### Cloudflare Pages (free static hosting)

Import this GitHub repository as a **Pages** project, then set:

- Production branch: `codex/site-usability-performance` (the branch containing the latest website).
- Root directory: `bhagwandas-site` (required; the repository root has no `package.json`).
- Framework preset: `Next.js (Static HTML Export)`.
- Build command: `npm run build:cloudflare`.
- Build output directory: `out` (relative to the root directory above).
- Environment variable: `NODE_VERSION=22`.

Save the settings and deploy the latest commit from this branch. Cloudflare gives the project a `*.pages.dev` address and rebuilds it on new pushes. If a deployment reports that `/opt/buildhome/repo/package.json` is missing, correct the **Root directory** setting before retrying.

The Cloudflare build enables Next.js static export, uses the existing WebP images without a server image optimizer, and excludes only the unused `logo-animation.mp4` from the generated upload because it exceeds Pages' 25 MiB file limit. The original video remains in `public/`. All animations and the email-draft enquiry form work in the browser. Normal local and Vercel builds keep their existing Next.js server behavior.

To check the Cloudflare output locally, run `npm run build:cloudflare` inside `bhagwandas-site`, then serve `out/` with a static file server, for example `python -m http.server 3003 --directory out`. Use a normal `npm run build` again before `npm start`.

## Content and contact

- Contact links and the enquiry form use `krishdodiya0212@gmail.com`.
- The form prepares an email draft; visitors send it through their email app. It does not submit to a server.
- Gallery captions describe the existing imagery. Add verified project names, locations and completion details when available.
- Images use optimized WebP copies with responsive sizing and lazy loading; original JPEGs are retained.
- The background video loads on desktop when motion and data-saving preferences allow it. Mobile visitors receive a lightweight image.
- The dark gold design includes a skippable blueprint entrance, section transition sweeps, scroll reveals, image parallax and an animated mobile menu. Reduced-motion preferences disable these effects.
- On larger screens, scrolling frames the hero, draws a blueprint through three process chapters and layers the project images. Phones and short viewports use ordinary document flow with lighter effects.
- The full hero navigation collapses into a single floating menu control while scrolling. Its ring tracks reading progress; the full-screen site index opens with a circular reveal and remains keyboard accessible.
- An interactive architectural study assembles a building as visitors scroll. Foundation, Structure and Detail controls highlight its layers; phones and reduced-motion views show the complete illustration.

The root `index.html`, `styles.css` and `script.js` are an older static prototype, not the Next.js application.
