Created: 2026-05-22 20:22 UTC
Last Updated: 2026-05-22 20:28 UTC
Status: Done

# Old Browser Surfing

## Problem

Ask Finder will eventually return links, but the app has no in-app browser surface for opening those links. Users also need a desktop browser icon they can move around and click to surf manually.

## Root Cause

The desktop currently only models Finder windows, sticky notes, text editors, and static external links. There is no browser window state, URL state, or desktop browser launcher.

## Proposed Solution

- Add a draggable `Browser` desktop icon.
- Add a movable, resizable Mac OS X 10.3-style browser window.
- Add an address bar so users can type a URL and surf inside an iframe when the site allows embedding.
- Add Ask Finder link buttons that open inside the browser window.
- Keep existing desktop icons, menus, Trash, notes, editors, and static hosting behavior intact.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- User-entered domains without protocol should normalize to `https://`.
- Some sites block iframe embedding; the browser should still show an external-open fallback.
- Browser icon should stay draggable and resize-aware like the other desktop icons.
- The browser window should clamp within the viewport on resize.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser check: desktop Browser icon opens the old browser window.
- Browser check: Ask Finder link buttons open links in the browser window.
- Browser check: address bar normalizes bare domains.

## Task Completion Log

- 2026-05-22 20:25 UTC: Added draggable browser desktop icon, Mac OS X 10.3-style browser window, URL bar, iframe surf area, external-open fallback, and Ask Finder link buttons that open in the browser. Verified with `npm run lint`, `npm run build`, and browser checks.
- 2026-05-22 20:28 UTC: Made the browser resize handle visible above the embedded page and verified dragging it resizes the browser from `700x500` to `780x560`.
