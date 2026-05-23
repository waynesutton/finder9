Created: 2026-05-22 17:34 UTC
Last Updated: 2026-05-22 17:36 UTC
Status: Done

# Search And Clock UI Polish

## Problem

The Finder search icon overflows the menu bar and visually collides with Help. The clock widget has low-contrast text inside the dark clock case and the reset copy feels cramped.

## Root Cause

The search icon dimensions and handle were too large for the 30px Mac OS 9 menu bar. The clock brand inherited dark text styling while sitting on a dark gray widget case.

## Proposed Solution

- Shrink the menu search glyph and handle so it stays inside the menu bar.
- Keep the search field icon appropriately sized inside the search panel.
- Set clock case label text to white.
- Tighten the reset copy card below the clock for better readability.

## Files To Change

- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Search remains keyboard and pointer accessible.
- Help keeps enough spacing next to the search icon.
- Clock text remains legible on mobile.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser-check the menu search icon and clock widget.

## Task Completion Log

- 2026-05-22 17:34 UTC: PRD created.
- 2026-05-22 17:36 UTC: Shrunk the Finder search menu icon, fixed clock case text contrast to white, and tightened the reset copy. Verified with lint, build, and browser checks.
