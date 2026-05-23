# Ask Clear Chat Control

Created: 2026-05-23 19:36 UTC
Last Updated: 2026-05-23 19:42 UTC
Status: Done

## Problem

Ask Finder can keep a long thread open, but the user has no Finder-style control to clear the visible chat and start fresh.

## Root Cause

The Ask Finder panel only supports closing and expanding. It does not expose a reset action for the current local Agent thread.

## Proposed Solution

- Add a `Clear Chat` control next to `Expand` using the same Finder pill button style.
- Reset the local `askFinderThreadId` so the next prompt starts a new thread.
- Clear local Ask Finder input/error state.
- Keep Convex Agent backend history untouched for this first small UI action.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- The clear action should not run while Ask Finder is actively loading.
- Clearing should hide the current transcript panel.
- Existing close and expand behavior should stay unchanged.

## Verification Steps

- `npm run lint`
- `npm run build`

## Completion Log

- 2026-05-23 19:36 UTC: Added a Finder-style `Clear Chat` control next to `Expand` that resets the local Ask Finder thread and hides the transcript. Passed `npm run lint` and `npm run build`.
- 2026-05-23 19:42 UTC: Changed `Clear Chat` to use the same pill button styling as `Expand`. Passed `npm run lint` and `npm run build`.
