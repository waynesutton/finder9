# Ask Icon Tooltips

Created: 2026-05-23 19:34 UTC
Last Updated: 2026-05-23 19:34 UTC
Status: Done

## Problem

The Ask Finder shortcut icons are visually clear once learned, but they do not show Mac OS 9-style visible tips for visitors discovering the app.

## Root Cause

The buttons have `aria-label` values for assistive tech, but no styled visible tooltip treatment.

## Proposed Solution

- Add short tooltip text to the four Ask Finder shortcut icon buttons.
- Style only those Ask Finder icons with Finder 9-inspired help-tip boxes.
- Show tooltips on hover and keyboard focus.
- Preserve current button actions and accessible labels.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Tooltips should not appear on other desktop icons or menu items.
- Tooltips should not block clicks on the Ask icons.
- Keyboard users should see the same tooltip on focus.

## Verification Steps

- `npm run lint`
- `npm run build`

## Completion Log

- 2026-05-23 19:34 UTC: Added Finder 9-inspired hover/focus tooltips to the four Ask Finder shortcut icons. Passed `npm run lint` and `npm run build`.
