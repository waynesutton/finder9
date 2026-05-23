# Social Metadata And Favicon

Created: 2026-05-23 19:20 UTC

## Goal

Use the provided app screenshot for social previews and replace the default Vite favicon with a Finder-style app icon.

## Scope

- Generate a 1200x630 Open Graph image from the supplied screenshot.
- Add SEO, social sharing, geo, and answer-engine metadata to `index.html`.
- Add Twitter `summary_large_image` metadata.
- Add JSON-LD for the web app and common app questions.
- Replace the default favicon with a small retro hard-drive SVG.

## Verification

- Confirmed `public/og-image.png` is 1200x630.
- Passed `npm run lint`.
- Passed `npm run build`.
