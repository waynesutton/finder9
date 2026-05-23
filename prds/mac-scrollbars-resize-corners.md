# Mac OS 9 Scrollbars And Resize Corners

Created: 2026-05-23 19:23 UTC
Last Updated: 2026-05-23 19:23 UTC
Status: Done

## Problem

The app windows mix default browser scrollbars, fake scrollbar rails, and mismatched resize corners. The result does not match the Mac OS 9 Finder screenshots closely enough.

## Root Cause

Todo and Trash use a painted right border as a scrollbar rail, while Ask Finder, the Link Launcher, sticky notes, and text editors rely on native scrollbars. Resize handles are also defined separately, so their appearance drifts between windows.

## Proposed Solution

- Add shared Mac OS 9-style scrollbar rules for every scrollable window surface.
- Remove fake scrollbar rails from Todo, Trash, and text editor content.
- Add one Finder-style resize handle pattern and reuse it across Todo, Trash, Ask Finder, Link Launcher, and text editors.
- Keep behavior unchanged.

## Files To Change

- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Scrollbars should still work in Chromium/WebKit and fall back cleanly in Firefox.
- Resize corners should not hide important window content.
- Mobile window padding should stay compact.

## Verification Steps

- `npm run lint`
- `npm run build`

## Completion Log

- 2026-05-23 19:23 UTC: Added shared Mac OS 9-style scrollbar styling and unified Finder resize corners across scrollable/resizable app windows. Passed `npm run lint` and `npm run build`.
