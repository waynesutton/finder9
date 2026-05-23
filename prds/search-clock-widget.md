Created: 2026-05-22 17:24 UTC
Last Updated: 2026-05-22 17:30 UTC
Status: Done

# Finder Search And Clock Widget

## Problem

The menu bar has no search control, and the reset countdown clock reads more like a text panel than a Mac OS widget.

## Root Cause

Convex search indexes and query functions are not defined for the todo, sticky note, or text editor tables. The clock widget is styled as a horizontal status panel instead of a compact square widget with the reset text underneath.

## Proposed Solution

- Add Convex full text search indexes to searchable tables.
- Add a Convex query that searches todos, sticky notes, text editor titles, and editor content.
- Add a Mac OS 9 Finder-style search icon next to Help that opens a search panel.
- Render reactive search results from Convex.
- Restyle the reset clock as a compact Mac widget with countdown copy below it.

## Files To Change

- `convex/schema.ts`
- `convex/search.ts`
- `src/App.tsx`
- `src/App.css`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Empty search should not query Convex.
- Trashed items should not appear in results.
- Text editor title and content matches should not duplicate the same document.
- Search UI should fit near the menu bar without blocking Help.
- Clock text should stay readable on mobile.

## Verification Steps

- Run `npx convex dev --once`.
- Run `npm run lint`.
- Run `npm run build`.
- Browser-test search panel visibility, results rendering, Help link, and clock layout.

## Task Completion Log

- 2026-05-22 17:24 UTC: PRD created.
- 2026-05-22 17:30 UTC: Added Convex full text search indexes, search query, Finder-style menu search panel, and compact Mac widget clock styling. Verified with lint, build, and browser search checks.
