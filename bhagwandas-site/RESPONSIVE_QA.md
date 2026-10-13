# Responsive checks

Verified against the production static export in the Chromium preview on 13 October 2026.

- Viewports: 320×568, 360×640, 390×844, 430×932, 600×800, 768×1024, 844×390, 1024×768, 1304×884 and 1366×550.
- No horizontal page overflow; headings, image panels, forms and building-layer controls fit their containers.
- At 320×568 the hero enquiry button is visible and the compact menu does not overlap the brand. All six menu destinations are reachable.
- At 844×390 the hero uses two columns. The menu can scroll while its Close button stays visible.
- Phone menu → Contact and a fresh `#contact` load land below the fixed menu control. Browser Back with the menu open closes the dialog and releases the page scroll lock.
- Moving text pauses and resumes across a viewport resize. Construction image dragging updates the slider; keyboard controls and the building-layer buttons also work.
- Form inputs use 16px text and at least 50px height. Main menu, slider and building-layer controls have at least 44px targets.
- `npm run lint`, `npm run build`, and `npm run build:cloudflare` pass. The Cloudflare export passes its 25 MiB asset check.

## Regression steps

1. Open `/#contact` on a narrow viewport; wait for page setup. Confirm the Contact heading is visible below the fixed menu button.
2. Open the menu, select Home, then reopen it and select Contact. Let scrolling finish; confirm the heading stays in place. Repeat with browser Back while the menu is open.
3. Rotate a phone viewport to landscape with the menu open. Scroll to Contact and the email link; confirm Close remains reachable and closing restores page scrolling.
4. Pause the principles strip, resize the viewport, then press Play. Confirm its text moves again.
5. Drag the construction image split; scroll vertically over the image on a touch device. Try the range with arrow keys and select each building layer.
6. Enable Reduce Motion in the operating system/browser, reload, and confirm all text and photos remain visible without scrolling scenes. Turn it on during a section transition and check that scrolling settles.

Viewport tests use the desktop Chromium engine. Physical iOS/Safari, Android browser chrome, the on-screen keyboard and system Reduce Motion were not device-tested; their fallbacks and cleanup were reviewed in code. Test them before an awards submission.
