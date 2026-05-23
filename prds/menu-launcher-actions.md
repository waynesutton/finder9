Created: 2026-05-22 18:42 UTC
Last Updated: 2026-05-22 18:44 UTC
Status: Done

# Menu Launcher Actions

## Problem

The menu bar items `Note`, `Sticky`, and `Todo` all open the Todo Folder. The desktop sticky launcher is labeled `New Note` and uses a document-and-pencil icon, which makes it look like a text editor instead of a sticky note.

## Root Cause

The menu buttons were previously wired to a shared `openTodos` handler. The sticky launcher reused the document-style `note-icon-shape` artwork and label.

## Proposed Solution

- Wire `Note` to create/open a text editor.
- Wire `Sticky` to create/open a yellow sticky note.
- Keep `Todo` opening the Todo Folder.
- Rename the desktop sticky launcher to `New Sticky`.
- Restyle the desktop sticky launcher as a Mac OS-style yellow sticky note.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Menu handlers should not navigate or open the wrong window.
- Desktop icon drag behavior should still avoid accidental click actions.
- Sticky launcher should still create a yellow sticky note.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser check: Note creates a text editor.
- Browser check: Sticky creates a sticky note.
- Browser check: Todo opens the Todo Folder.
- Browser check: desktop launcher reads `New Sticky` and shows sticky-note artwork.

## Task Completion Log

- 2026-05-22 18:44 UTC: Split menu launchers, renamed the desktop sticky launcher to `New Sticky`, restyled it as a yellow sticky note, and verified with `npm run lint`, `npm run build`, and browser click checks.
