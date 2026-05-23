# Stack Read-Only Doc

Created: 2026-05-23 19:26 UTC
Last Updated: 2026-05-23 19:26 UTC
Status: Done

## Problem

Visitors can use the app, but there is no in-app document that explains what the project is, what stack it uses, and how Convex powers the demo.

## Root Cause

The app has editable Convex-backed text editors, but no permanent read-only document for project context. If this were stored as a normal text editor, the hourly cleanup could wipe it or users could edit/delete it.

## Proposed Solution

- Add a built-in desktop document named `Stack`.
- Open it in a Mac OS 9-style text editor window.
- Make it read-only and visually labeled as read-only.
- Include a GitHub repo link to `waynesutton/finder9`.
- Explain React, Vite, Convex, Static Hosting, Agent, Presence, Search, Cron, and Codex in plain language.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- The Stack doc should not be affected by Trash, hourly cleanup, or editable text editor mutations.
- The Stack desktop icon should move like other desktop icons.
- The Stack window should move and resize like other editor windows.

## Verification Steps

- `npm run lint`
- `npm run build`

## Completion Log

- 2026-05-23 19:26 UTC: Added the built-in read-only `Stack` document, desktop icon, Finder text-editor window, repo link, and stack explanation copy. Passed `npm run lint` and `npm run build`.
