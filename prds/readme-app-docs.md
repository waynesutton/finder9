Created: 2026-05-23 19:50 UTC
Last Updated: 2026-05-23 19:50 UTC
Status: Done

# README app docs

## problem

The root README still described the default React + TypeScript + Vite template, so a new developer could not tell what Finder9 does or how the Convex stack fits together.

## root cause

The app changed from a starter template into a Mac OS 9 Finder-inspired Convex demo, but the project README was never replaced with app-specific documentation.

## proposed solution

Replace the starter README with a concise Finder9 overview that explains the product, runtime stack, Convex Agent/Presence/Search/Static Hosting usage, hourly cron reset, setup commands, environment variables, scripts, and key files.

## files to change

- `README.md`
- `task.md`
- `changelog.md`
- `files.md`
- `prds/readme-app-docs.md`

## edge cases

- Keep the README specific to the current app instead of documenting unused starter-template features.
- Avoid exposing any real secret value for `OPENAI_API_KEY`.
- Keep setup clear for a new developer.

## verification steps

- Review README for accuracy against `src/App.tsx`, `package.json`, and Convex component registration.
- Run `npm run lint`.
- Run `npm run build`.
- Check edited docs for accidental NUL bytes.

## task completion log

- 2026-05-23 19:50 UTC: Replaced the Vite starter README with Finder9 app, stack, Convex, setup, script, and key file documentation.
- 2026-05-23 19:50 UTC: Synced `task.md`, `changelog.md`, and `files.md`; verified with `npm run lint` and `npm run build`.
