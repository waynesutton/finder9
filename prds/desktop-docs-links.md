Created: 2026-05-22 15:58 UTC
Last Updated: 2026-05-22 16:00 UTC
Status: Done

# Desktop Docs Links And Folder Controls

## Problem

The desktop still has an unused LaserWriter icon, Help is not linked to Convex docs, the Todo Folder cannot be closed and reopened from a desktop icon, and closed sticky/editor document icons are not draggable like Finder desktop documents.

## Root Cause

The app only tracks Trash open state, the Todo Folder always renders, menu items are buttons, and floating drag behavior is attached to open window title bars but not closed desktop document icons.

## Proposed Solution

- Add a Todo Folder desktop icon that opens and closes the Todo Folder window.
- Wire the Todo Folder close control to hide the folder window.
- Remove the LaserWriter desktop icon.
- Convert Help in the menu bar to a Mac OS 9-styled link to `https://docs.convex.dev/`.
- Make closed sticky notes and closed text editor documents draggable.
- Keep text editor windows draggable and resizable.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Dragging closed document icons should not force them open.
- Clicking a closed document icon without dragging should reopen it.
- The Todo Folder desktop icon should reopen the folder after its close control is clicked.
- External links should open in a new tab.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser-test Help link URL, LaserWriter removal, Todo Folder open/close, and closed document icon drag behavior.

## Task Completion Log

- 2026-05-22 15:58 UTC: PRD created.
- 2026-05-22 16:00 UTC: Removed LaserWriter, linked Help to Convex docs, added Todo Folder desktop open/close, and made closed sticky/editor document icons draggable. Verified with lint, build, and browser checks.
