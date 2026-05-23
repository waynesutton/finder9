Created: 2026-05-22 07:06 UTC
Last Updated: 2026-05-22 07:06 UTC
Status: Done

# Resizable Finder Windows

## Problem

The Mac OS 9 resize handles are visible but decorative. Users can drag the Todo Folder and Trash windows, but cannot resize either window.

## Root Cause

Window dimensions are still fixed by CSS widths and minimum heights. The resize handle has no pointer event handler or size state.

## Proposed Solution

- Add type-safe per-window size state for Todo Folder and Trash.
- Resize from the bottom-right handle with pointer events.
- Clamp each window to sensible minimum sizes and the current viewport.
- Keep the existing Mac OS 9 visuals, drag behavior, z-index behavior, and Trash restore flow.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Resizing should not start window dragging.
- Windows should not resize below usable content dimensions.
- Windows should not grow beyond the visible desktop.
- Trash and Todo Folder should keep independent sizes.
- Mobile/narrow viewport sizes should stay usable.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser-test resizing Todo Folder and Trash from the lower-right handles.
- Browser-test that dragging still works after resizing.

## Task Completion Log

- 2026-05-22 07:06 UTC: PRD created.
- 2026-05-22 07:06 UTC: Implemented bottom-right resize handles for Todo Folder and Trash. Verified lint, build, and browser resize behavior.
