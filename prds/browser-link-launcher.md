Created: 2026-05-23 19:09 UTC
Last Updated: 2026-05-23 19:11 UTC
Status: Done

# Browser Link Launcher

## Problem

The Old Browser tries to embed modern websites in an iframe, but many sites block embedded browsing. This makes the window look broken even though the link itself is valid.

## Root Cause

Modern sites often set security headers that prevent iframe embedding. Trying to bypass that is unreliable and not worth extra AI or backend work for this demo.

## Proposed Solution

- Keep the Old Browser window for the Mac OS visual experience.
- Change it into a link preview and launcher.
- Derive the preview title/host/path locally from the URL.
- Make `Open in New Tab` the primary action for all links.
- Keep the address bar, Home button, draggable window, and resize behavior.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Empty address should fall back to `https://www.convex.dev/`.
- URLs without protocols should normalize to `https://`.
- Invalid URLs should still show the raw address and let users edit it.
- Ask Finder link buttons should continue opening this launcher window.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser check: Old Browser shows a link preview instead of a blocked iframe.
- Browser check: Open in New Tab works for external links.

## Task Completion Log

- 2026-05-23 19:11 UTC: Converted the Old Browser from an iframe embedder into a local link preview and external launcher. Verified with `npm run lint` and `npm run build`.
