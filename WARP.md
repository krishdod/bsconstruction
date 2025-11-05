# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

A static construction company website inspired by https://www.maman-corp.com/. Built with vanilla HTML, CSS, and JavaScript—no build tools or dependencies required.

## Commands

### Development

**Serve locally (recommended):**
```pwsh
npx serve .
```

**Open directly in browser:**
```pwsh
Start-Process index.html
```

### Testing

No automated tests. Manual testing involves opening index.html and verifying:
- Mobile menu toggle (click hamburger at narrow widths)
- Footer year displays current year
- Navigation links scroll to sections
- Responsive layout at mobile/tablet/desktop breakpoints

## Architecture

### File Structure

- **index.html** – Single-page layout with semantic sections (hero, services, projects, about, contact)
- **styles.css** – CSS custom properties in `:root` for theming; mobile-first responsive design with `@media (max-width: 800px)`
- **script.js** – DOM manipulation for mobile nav toggle and dynamic year in footer
- **assets/images/** – Static image directory (currently empty; placeholders used in HTML)

### Styling System

**CSS Custom Properties:**
- `--bg`, `--bg-alt` – Background colors (dark slate/gray palette)
- `--text`, `--muted` – Text colors (light gray, muted slate)
- `--primary` – Brand color (amber)
- `--card` – Card background

**Layout Utilities:**
- `.container` – Max-width 1120px, horizontal centering
- `.grid-3` – Three-column grid, collapses to single column on mobile
- `.section` – Consistent vertical padding (64px)

**Component Classes:**
- `.site-header` – Sticky header with backdrop blur
- `.hero` – Full-width hero with gradient overlay
- `.card` – Bordered rounded cards for services
- `.project` – Figure elements with placeholder divs for project images
- `.btn`, `.btn-primary` – Button styles

### JavaScript Behavior

- **Mobile Navigation:** Toggles `.open` class on `#nav` when `#menuToggle` is clicked
- **Dynamic Year:** Sets `#year` span to current year (`new Date().getFullYear()`)

All JavaScript is defensive (checks element existence before adding listeners).

## Design Patterns

- **Vanilla Stack:** No frameworks, bundlers, or transpilation—direct browser execution
- **Progressive Enhancement:** Core content accessible without JavaScript
- **Mobile-First CSS:** Base styles for mobile, `@media` query adds desktop layout
- **CSS Variables for Theming:** Change color scheme by updating `:root` values

## Adding Features

**New Sections:**
1. Add `<section>` in index.html with unique `id`
2. Update `<nav>` with anchor link
3. Add styles in styles.css following existing `.section` pattern

**Image Assets:**
- Place images in `assets/images/`
- Replace `.placeholder` divs in `.project` figures with `<img>` tags
- Optimize images before adding (this is a static site with no build step)

**Third-Party Libraries:**
If adding dependencies:
1. Create `package.json` with `npm init`
2. Update README.md with installation/build steps
3. Add `node_modules/` to `.gitignore` (already present)
