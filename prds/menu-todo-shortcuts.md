Created: 2026-05-22 18:05 UTC
Last Updated: 2026-05-22 18:07 UTC
Status: Done

# Menu Todo Shortcuts

## Problem

The Finder-style menu labels are visually present but most do not do anything. The requested behavior is for File, Edit, View, Special, Note, Sticky, and Todo to open the Todo Folder window.

## Root Cause

The menu bar labels are static buttons without action handlers, and Note, Sticky, and Todo menu labels are not present.

## Proposed Solution

- Wire File, Edit, View, Special, Note, Sticky, and Todo buttons to `openTodos`.
- Add Note, Sticky, and Todo menu labels before the search/help area.
- Preserve the existing Mac OS 9 menu styling and Help/search behavior.

## Files To Change

- `src/App.tsx`
- `task.md`
- `changelog.md`

## Edge Cases

- If the Todo Folder is closed, any menu shortcut should reopen it.
- If it is already open, the shortcut should bring it to the front.
- Help should remain a docs link and search should remain a search toggle.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser-test each menu shortcut.

## Task Completion Log

- 2026-05-22 18:05 UTC: PRD created.
- 2026-05-22 18:07 UTC: Added Note, Sticky, and Todo menu labels and wired File, Edit, View, Special, Note, Sticky, and Todo to open the Todo Folder. Verified with lint, build, and browser menu checks.
