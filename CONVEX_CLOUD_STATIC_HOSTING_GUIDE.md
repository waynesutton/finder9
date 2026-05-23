# Convex Cloud Static Hosting Guide

Use this when you are ready to move this app from the local Convex backend to Convex Cloud and publish the Vite frontend with Convex Static Hosting.

This repo already has the Static Hosting component installed and wired.

## Current App Setup

Already present:

- Package: `@convex-dev/static-hosting`
- Component registration: `convex/convex.config.ts`
- Static upload API: `convex/staticHosting.ts`
- Static HTTP routes: `convex/http.ts`
- Frontend fallback URL support: `src/main.tsx`
- Deploy scripts: `package.json`

Relevant scripts:

```bash
npm run build
npm run deploy
npm run deploy:static
npm run deploy:static:dev
```

## Step 1: Confirm The App Builds Locally

Run this first:

```bash
npm run lint
npm run build
```

Both should complete without errors.

## Step 2: Log Into Convex

```bash
npx convex login
```

This opens a browser login. Finish the login flow, then return to the terminal.

Verify the CLI can see your account:

```bash
npx convex dashboard
```

## Step 3: Connect This Repo To A Convex Cloud Project

Run:

```bash
npx convex dev
```

Follow the prompts:

- Choose or create the Convex project for this app.
- Choose a development deployment.
- Let Convex update `.env.local`.

After this, `.env.local` should point at a Convex Cloud deployment instead of the local backend. It should include values like:

```bash
CONVEX_DEPLOYMENT=...
VITE_CONVEX_URL=https://...
```

Keep `npx convex dev` running while testing locally against the cloud dev deployment.

## Step 4: Push Convex Functions And Components

In another terminal:

```bash
npx convex dev --once
```

This pushes:

- Schema
- Queries, mutations, actions, HTTP routes
- Presence component config
- Static Hosting component config
- Cron jobs

## Step 5: Test Static Hosting Upload To Dev

Do not run `npm run build` separately for this deploy step. The Static Hosting CLI needs to build with the correct target Convex URL.

Run:

```bash
npm run deploy:static:dev
```

Then verify assets were uploaded:

```bash
npx convex run staticHosting:listAssets '{"limit":10}' --typecheck=disable --codegen=disable
```

Expected result:

- `/index.html`
- built JavaScript asset
- built CSS asset
- public assets like `/convex-symbol-color.svg`

## Step 6: Open The Dev Hosted Site

Find the site URL in `.env.local` if Convex wrote it:

```bash
cat .env.local
```

Look for:

```bash
VITE_CONVEX_SITE_URL=https://...
```

Open that URL in the browser.

Verify:

- The Mac OS Finder UI loads.
- The Convex symbol appears in the top-left menu.
- Ask Finder is centered.
- Desktop icons work.
- Todo, Sticky, and Note menu items work.
- Trash restore works.
- The app still has no horizontal overflow on mobile.

## Step 7: Deploy To Production

Use the combined deploy script:

```bash
npm run deploy
```

This is the preferred production path because it deploys Convex and uploads the static build through the Static Hosting tool.

If you need to split it into two explicit steps:

```bash
npx convex deploy
npm run deploy:static
```

Do not run `npm run build` manually before `npm run deploy:static`. Use the Static Hosting CLI build step so `VITE_CONVEX_URL` is set for production.

## Step 8: Verify Production

Open the production Convex site URL:

```text
https://your-deployment.convex.site
```

Run through the same smoke test:

- Page loads without console errors.
- `Note` creates a text editor.
- `Sticky` creates a sticky note.
- `Todo` opens the Todo Folder.
- `New Sticky` desktop icon creates a sticky note.
- `New Editor` desktop icon creates a text editor.
- Trash opens and restore works.
- Ask Finder placeholder works.
- Built with Convex and Built with Codex links render.
- Mobile viewport has no horizontal scroll.

## Production Environment Variables

For local interactive deployment:

```bash
npx convex login
```

For CI or non-interactive deployment:

```bash
CONVEX_DEPLOY_KEY=<production deploy key>
```

Do not commit deploy keys.

The Vite frontend uses:

```bash
VITE_CONVEX_URL=<deployment url>
```

The Static Hosting CLI sets this correctly when using `upload --build --prod` or the `deploy` script.

## If Deployment Fails

Auth error:

```bash
npx convex login
```

Wrong backend URL baked into frontend:

```bash
npm run deploy:static
```

Do not manually build first.

Missing static assets:

```bash
npm run deploy:static
npx convex run staticHosting:listAssets '{"limit":10}' --typecheck=disable --codegen=disable
```

Functions not available:

```bash
npx convex deploy
```

Local cloud dev not updating:

```bash
npx convex dev --once
```

## Source Docs

- [Static Hosting setup checklist](STATIC_HOSTING_SETUP.md)
- [Convex Static Hosting component docs](https://www.convex.dev/components/static-hosting/static-hosting.md)
- [Convex Static Hosting LLM notes](https://www.convex.dev/components/static-hosting/llms.txt)
