Created: 2026-05-22 07:17 UTC
Last Updated: 2026-05-22 07:39 UTC
Status: Done

# Sticky Notes, Text Editors, Presence, And Hourly Wipe

## Problem

The Finder desktop only supports todos. The requested experience needs movable sticky notes, multiple BBEdit-style text editor windows, multiplayer presence in editors, and a visible hourly wipe countdown.

## Root Cause

There are no Convex tables or functions for sticky notes or text editors, no Presence component registration, and no Convex cron schedule for cleanup.

## Proposed Solution

- Add `stickyNotes` and `textEditors` tables with soft-delete fields.
- Add CRUD-style Convex functions for sticky notes and text editors.
- Register `@convex-dev/presence` and expose the Presence functions for editor rooms.
- Add an hourly Convex cron that deletes all todos, sticky notes, and text editors.
- Add a Mac OS 9 clock/countdown widget showing the next hourly wipe.
- Keep existing Todo Folder, Trash, drag, resize, restore, and Static Hosting behavior working.

## Files To Change

- `convex/schema.ts`
- `convex/convex.config.ts`
- `convex/presence.ts`
- `convex/stickyNotes.ts`
- `convex/textEditors.ts`
- `convex/maintenance.ts`
- `convex/crons.ts`
- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Sticky notes are draggable but not resizable.
- Text editors are draggable and resizable.
- Trash should represent todos, sticky notes, and text editors.
- Empty Trash should permanently delete all trashed item types.
- Hourly wipe should clear active and trashed data.
- Presence should be room-scoped per text editor.

## Verification Steps

- Run `npx convex dev --once` or rely on active `npx convex dev` to regenerate API types.
- Run `npm run lint`.
- Run `npm run build`.
- Browser-test creating/editing/moving sticky notes and text editors.
- Browser-test Trash restore/delete behavior for all item types.
- Browser-test clock/countdown widget visibility.

## Task Completion Log

- 2026-05-22 07:17 UTC: PRD created.
- 2026-05-22 07:39 UTC: Added sticky notes, text editor documents with Presence, shared Trash handling, hourly wipe cron, and clock/countdown widget. Verified with Convex generation, lint, build, and in-app browser checks.
