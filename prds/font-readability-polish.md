Created: 2026-05-22 17:48 UTC
Last Updated: 2026-05-22 17:49 UTC
Status: Done

# Font Readability Polish

## Problem

The Mac OS 9 styling is working, but much of the text looks too pixelated and hard to read.

## Root Cause

Global CSS explicitly disables WebKit font smoothing, and the UI leans on bitmap-style Mac font fallbacks. That preserves retro character, but it reduces readability on modern displays.

## Proposed Solution

- Enable antialiased font rendering globally.
- Introduce smoother Finder-style font variables.
- Keep Mac OS 9 visual structure, borders, shadows, and icon styling.
- Use smoother system fonts for Finder chrome and continue using Comic Sans where the app intentionally uses note/editor handwriting.

## Files To Change

- `src/index.css`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Text must still fit buttons, desktop labels, and compact panels.
- Search, clock, sticky notes, and editor text should remain readable.
- Mac OS 9 styling should remain visually recognizable.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser-check computed font smoothing and screenshots.

## Task Completion Log

- 2026-05-22 17:48 UTC: PRD created.
- 2026-05-22 17:49 UTC: Enabled antialiased font smoothing and swapped Finder typography to smoother system fallbacks while preserving Mac OS 9 styling. Verified with lint, build, and browser checks.
