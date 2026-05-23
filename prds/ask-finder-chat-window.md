Created: 2026-05-23 18:16 UTC
Last Updated: 2026-05-23 19:08 UTC
Status: Done

# Ask Finder Chat Window

## Problem

Ask Finder responses are too narrow for longer Agent answers and sit in a fixed panel under the Spotlight row. Users need more control over the chat response area.

## Root Cause

The current response UI uses a static card with a small max width and no window controls. The transcript renders as a flat list, so multi-turn messages do not read like threaded Finder conversations.

## Proposed Solution

- Make the Ask Finder response panel wider by default so it aligns under the input and shortcut icons.
- Add a Mac OS-style title bar that supports panel repositioning.
- Add Mac OS Finder 9-style close affordances with a title-bar close button and Escape key support.
- Add an expand/compact control and bottom-right resize handle.
- Group messages by Agent message order so each prompt/response pair reads as a thread.
- Preserve existing Agent streaming, old-browser link buttons, mobile responsiveness, and other desktop features.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Empty prompt should still do nothing.
- Moving or resizing should not submit the form.
- The panel should stay usable on mobile and not force horizontal overflow.
- Link buttons should keep opening the old browser window.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser check: response panel appears wider under the Spotlight input and icons.
- Browser check: title bar repositioning works.
- Browser check: expand/compact changes the panel size.
- Browser check: resize handle adjusts the panel.
- Browser check: title-bar close button and Escape close the panel without clearing the thread.

## Task Completion Log

- 2026-05-23 19:05 UTC: Added the wider Ask Finder chat panel, title-bar repositioning, expand/compact control, resize handle, and threaded transcript grouping. Verified with `npm run lint`, `npm run build`, and localhost HTTP check.
- 2026-05-23 19:08 UTC: Added a Finder-style close button and Escape-key close behavior for the Ask Finder chat panel. Verified with `npm run lint` and `npm run build`.
