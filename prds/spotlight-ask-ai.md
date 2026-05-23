Created: 2026-05-22 18:25 UTC
Last Updated: 2026-05-22 22:43 UTC
Status: Done

# Spotlight Ask AI

## Problem

The app has a menu-bar Convex search panel, but it does not yet have a centered Spotlight-style ask box for future AI search. The Todo Folder also opens by default, which makes the desktop feel less like a clean Finder workspace.

The Ask Finder UI also still showed a hardcoded future-integration placeholder after `OPENAI_API_KEY` had been added to Convex dev and prod environment variables.

The one-shot action worked as a bridge, but Ask Finder needed to become a persistent chat surface with streamed responses and future room for read-only tools.

## Root Cause

The current startup state initializes `todoOpen` to `true`, and there is no separate desktop-level AI prompt surface. The existing search UI is scoped to full text search results, not future OpenAI-backed Ask AI behavior.

The frontend submit handler never called a Convex action, so Convex environment variables could not affect the Ask Finder response.

The direct OpenAI action did not store conversation history or expose streamed message deltas to React.

## Proposed Solution

- Default the Todo Folder window to closed.
- Add a centered Mac OS Finder/Spotlight-inspired Ask AI box.
- Wire the Ask AI box to the Convex Agent component with read-only thread history, saved user prompts, streamed assistant deltas, current Finder data context, and `useUIMessages` rendering.
- Keep Ask Finder read-only for this release: it can summarize, search, explain, and recommend links, but it cannot mutate todos, notes, editors, Trash, cron, or hosting.
- Preserve the existing menu Convex search, draggable icons, Trash, sticky notes, text editors, and clock.

## Files To Change

- `src/App.tsx`
- `src/App.css`
- `convex/askAi.ts`
- `convex/convex.config.ts`
- `package.json`
- `task.md`
- `changelog.md`
- `files.md`

## Edge Cases

- Empty prompt should not submit.
- Ask AI box should not block desktop icons or existing window interactions.
- Mobile layout should fit without horizontal scrolling.
- The existing Convex search panel should keep its current behavior.

## Verification Steps

- Run `npm run lint`.
- Run `npm run build`.
- Browser check: Todo Folder is closed on first load.
- Build check: `convex/askAi.ts` type-checks with the React app.
- Browser check: centered Ask AI box accepts a prompt, shows loading state, and renders the Convex/OpenAI action response.
- Convex check: `npx convex dev --once` succeeds after Agent component registration.
- Browser check: Ask Finder displays saved user/assistant messages and opens useful links in the old browser.

## Task Completion Log

- 2026-05-22 18:27 UTC: Added centered Spotlight Ask AI placeholder UI, made Todo Folder closed by default, and verified with `npm run lint`, `npm run build`, and browser checks.
- 2026-05-22 18:35 UTC: Polished Ask Finder into a slimmer Spotlight-style row with circular shortcut buttons and response text that appears only after submit. Verified with `npm run lint`, `npm run build`, and browser checks.
- 2026-05-22 20:19 UTC: Recorded the future AI chat requirement to use Convex Persistent Text Streaming with `@convex-dev/persistent-text-streaming`.
- 2026-05-22 22:10 UTC: Replaced the placeholder submit path with a Convex action backed by `OPENAI_API_KEY` and the OpenAI Responses API. Verified with `npm run lint` and `npm run build`.
- 2026-05-22 22:43 UTC: Upgraded Ask Finder to `@convex-dev/agent` with persisted threads, saved prompt messages, streamed assistant deltas, and React `useUIMessages` rendering. Verified with `npx convex dev --once`, `npm run lint`, `npm run build`, and a localhost HTTP check.
