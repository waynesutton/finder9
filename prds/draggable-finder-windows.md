Created: 2026-05-22 06:49 UTC
Last Updated: 2026-05-22 06:49 UTC
Status: Done

# Draggable Finder Windows

## Problem

The app has a Mac OS 9 Finder visual style, but the main folder window is fixed in place. Trash also replaces the main folder instead of opening as a separate Finder window.

## Root Cause

Window position is currently controlled entirely by CSS margin/layout, and app state uses one `activeFolder` value to swap the Todo and Trash views.

## Proposed Solution

- Track separate window positions for Todo and Trash in React state.
- Drag windows from their title bars with pointer events.
- Keep Todo Folder visible as the main window.
- Open Trash as a second draggable window when the desktop Trash icon is clicked.
- Preserve existing Todo, Trash, Restore, and Empty Trash behavior.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Dragging should not trigger when clicking close/zoom controls.
- Windows should stay within a reasonable viewport boundary.
- Trash should remain usable on narrow screens.
- Todo and Trash window stacking should update when each window is focused.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser-test opening Trash, dragging Todo Folder, dragging Trash, restoring a todo, and emptying Trash.

## Task Completion Log

- 2026-05-22 06:49 UTC: PRD created.
- 2026-05-22 06:49 UTC: Implemented independent draggable Todo Folder and Trash windows. Verified lint, build, drag behavior, restore, and empty Trash.
