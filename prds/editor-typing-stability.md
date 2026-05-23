# Editor Typing Stability

Created: 2026-05-23 19:30 UTC
Last Updated: 2026-05-23 19:32 UTC
Status: Done

## Problem

Typing in sticky notes and text editor documents can feel like letters overwrite each other.

## Root Cause

The editable fields render directly from Convex query values while every keystroke sends a mutation. If a previous server value returns while the user is still typing, React can briefly render stale text back into the field.

The console messages shown by the user are from the Grammarly browser extension. They are not app runtime errors, but Grammarly can inject UI into text fields and make the typing issue feel worse.

## Proposed Solution

- Add local draft inputs for sticky note text, text editor title, and text editor content.
- Debounce Convex saves so typing stays local and stable.
- Sync remote values only when the field is not actively focused.
- Opt app textareas and editor title input out of Grammarly injection.

## Files To Change

- `src/App.tsx`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Remote updates should still appear when the field is not focused.
- Empty editor titles still fall back to backend title normalization.
- Existing Trash, restore, Presence, and cron behavior should stay unchanged.

## Verification Steps

- `npm run lint`
- `npm run build`

## Completion Log

- 2026-05-23 19:32 UTC: Added local draft input wrappers for sticky notes and text editor fields, debounced Convex saves, remote sync only while unfocused, and Grammarly opt-out attributes. Confirmed the app does not reference `unload` or Grammarly scripts. Passed `npm run lint` and `npm run build`.
