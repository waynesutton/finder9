Created: 2026-05-22 20:18 UTC
Last Updated: 2026-05-22 20:18 UTC
Status: Done

# Mobile Responsive Desktop

## Problem

The Mac OS Finder-style desktop needed better mobile and tablet behavior. Desktop icons could remain at stale coordinates after viewport resizing, and the top-left menu mark needed to use the provided Convex symbol asset.

## Root Cause

Desktop icon positions were initialized once and only changed through drag interactions. The menu mark was drawn with CSS instead of using the provided SVG. Mobile and tablet breakpoints also needed extra spacing around the centered Spotlight row and desktop icon columns.

## Proposed Solution

- Add the provided Convex symbol SVG as a public asset.
- Use the Convex symbol in the top-left Finder menu mark.
- Add a resize listener that repositions or clamps desktop icons and floating windows on viewport changes.
- Split mobile desktop icons into left and right columns to avoid the centered Ask Finder row.
- Add a tablet breakpoint to keep the Ask Finder row away from the right-side desktop icon column.
- Improve mobile touch sizing and spacing for menu items, search, clock, and footer badges.

## Files Changed

- `public/convex-symbol-color.svg`
- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Mobile portrait should avoid horizontal scrolling.
- Desktop icons should remain inside the viewport after resizing.
- Ask Finder should not overlap desktop icons on mobile or tablet widths.
- Open windows and floating notes/editors should clamp back into view on resize.

## Verification Steps

- `npm run lint`
- `npm run build`
- Browser viewport check at 390x844.
- Browser viewport check at 900x700.

## Task Completion Log

- 2026-05-22 20:18 UTC: Added Convex menu icon asset, responsive icon repositioning, mobile/tablet spacing, and verified with lint, build, and browser viewport checks.
