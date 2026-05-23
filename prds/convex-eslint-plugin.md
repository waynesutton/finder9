# Convex ESLint Plugin

Created: 2026-05-23 19:19 UTC

## Goal

Install Convex's recommended ESLint rules so backend functions are checked for common Convex correctness and performance issues.

## Scope

- Add `@convex-dev/eslint-plugin` as a dev dependency.
- Register the recommended Convex ESLint flat config in `eslint.config.js`.
- Keep the existing React, TypeScript, and Vite lint setup intact.

## Notes

- npm required `--legacy-peer-deps` because the current app uses TypeScript 6 while `convex-helpers` declares an optional TypeScript 5 peer range.
- No code changes were needed after enabling the rules.

## Verification

- Passed `npm run lint`.
- Passed `npm run build`.
