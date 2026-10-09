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

## Content and contact

- Contact links and the enquiry form use `krishdodiya0212@gmail.com`.
- The form prepares an email draft; visitors send it through their email app. It does not submit to a server.
- Gallery captions describe the existing imagery. Add verified project names, locations and completion details when available.
- Images use optimized WebP copies with responsive sizing and lazy loading; original JPEGs are retained.
- The background video loads on desktop when motion and data-saving preferences allow it. Mobile visitors receive a lightweight image.
- The dark gold design includes a skippable blueprint entrance, section transition sweeps, scroll reveals, image parallax and an animated mobile menu. Reduced-motion preferences disable these effects.
- On larger screens, scrolling frames the hero, draws a blueprint through three process chapters and layers the project images. Phones and short viewports use ordinary document flow with lighter effects.

The root `index.html`, `styles.css` and `script.js` are an older static prototype, not the Next.js application.
