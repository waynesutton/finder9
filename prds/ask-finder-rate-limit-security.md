Created: 2026-05-23 19:52 UTC
Last Updated: 2026-05-23 19:52 UTC
Status: Done

# Ask Finder rate limit and security hardening

## problem

Ask Finder is a public demo chat and can schedule OpenAI-backed Agent work without a per-visitor throttle. That can burn API quota or make the demo noisy.

## root cause for bugs

The current `sendMessage` mutation only checks for a non-empty prompt before saving the message and scheduling the Agent response. Public Convex mutations do not expose a trusted browser IP address, and this app intentionally has no auth.

## proposed solution

Add server-side rate limiting keyed by a stable anonymous browser id, limit Ask Finder to 3 prompts per minute per visitor, cap prompt length, and show clear assistant warnings when the OpenAI key is missing, rate limited, or out of quota. Also add basic input size caps to the public demo mutations and search query.

## files to change

- `convex/schema.ts`
- `convex/askAi.ts`
- `convex/todos.ts`
- `convex/stickyNotes.ts`
- `convex/textEditors.ts`
- `convex/search.ts`
- `src/App.tsx`
- `task.md`
- `changelog.md`
- `files.md`
- `prds/ask-finder-rate-limit-security.md`

## edge cases

- Anonymous client keys can be reset by clearing browser storage, so this is abuse reduction, not identity-grade protection.
- API provider quota failures should be written back into the thread so visitors understand what happened.
- No browser default alerts.
- No auth should be added.

## verification steps

- Run `npm run lint`.
- Run `npm run build`.
- Run `npx convex dev --once`.
- Check edited files for accidental NUL bytes.

## task completion log

- 2026-05-23 19:52 UTC: Started rate-limit and public input hardening work for Ask Finder.
- 2026-05-23 19:52 UTC: Added the `askRateLimits` table, 3-per-minute anonymous visitor limit, Ask Finder prompt/thread/client key validation, provider quota warnings, and public input caps.
- 2026-05-23 19:52 UTC: Verified with `npm run lint`, `npm run build`, and `npx convex dev --once`.
