# Convex Static Hosting Setup Checklist

Source documentation retrieved:

- https://www.convex.dev/components/static-hosting/static-hosting.md
- https://www.convex.dev/components/static-hosting/llms.txt

Package:

```bash
npm install @convex-dev/static-hosting
```

Installed version in this app: `@convex-dev/static-hosting@0.1.3`.

## Exact Setup Checklist

1. Install the package:

   ```bash
   npm install @convex-dev/static-hosting
   ```

2. Register the Convex component in `convex/convex.config.ts`:

   ```ts
   import { defineApp } from "convex/server";
   import selfHosting from "@convex-dev/static-hosting/convex.config.js";

   const app = defineApp();
   app.use(selfHosting);

   export default app;
   ```

3. Expose the internal upload API and deployment query in `convex/staticHosting.ts`:

   ```ts
   import { components } from "./_generated/api";
   import {
     exposeDeploymentQuery,
     exposeUploadApi,
   } from "@convex-dev/static-hosting";

   export const {
     generateUploadUrl,
     generateUploadUrls,
     recordAsset,
     recordAssets,
     gcOldAssets,
     listAssets,
   } = exposeUploadApi(components.selfHosting);

   export const { getCurrentDeployment } = exposeDeploymentQuery(
     components.selfHosting,
   );
   ```

4. Register HTTP routes in `convex/http.ts`:

   ```ts
   import { httpRouter } from "convex/server";
   import { registerStaticRoutes } from "@convex-dev/static-hosting";
   import { components } from "./_generated/api";

   const http = httpRouter();

   registerStaticRoutes(http, components.selfHosting);

   export default http;
   ```

5. Make the frontend work both in Vite dev and when served from Convex static hosting:

   ```ts
   import { getConvexUrl } from "@convex-dev/static-hosting";

   const convex = new ConvexReactClient(
     import.meta.env.VITE_CONVEX_URL ?? getConvexUrl(),
   );
   ```

6. Add package scripts:

   ```json
   {
     "scripts": {
       "deploy": "npx @convex-dev/static-hosting deploy",
       "deploy:static": "npx @convex-dev/static-hosting upload --build --prod",
       "deploy:static:dev": "npx @convex-dev/static-hosting upload --build --dev"
     }
   }
   ```

7. Push Convex functions/component config:

   ```bash
   npx convex dev --once
   ```

8. Verify local/dev static upload:

   ```bash
   npm run deploy:static:dev
   npx convex run staticHosting:listAssets '{"limit":10}' --typecheck=disable --codegen=disable
   ```

9. Deploy production when logged into Convex:

   ```bash
   npx convex login
   npm run deploy
   ```

   Or deploy in two steps:

   ```bash
   npx convex deploy
   npm run deploy:static
   ```

## Required Environment Variables

For local development, Convex created these in `.env.local`:

```bash
CONVEX_DEPLOYMENT=anonymous:anonymous-agent
VITE_CONVEX_URL=http://127.0.0.1:3210
VITE_CONVEX_SITE_URL=http://127.0.0.1:3211
```

For production CI or non-interactive deployment:

```bash
CONVEX_DEPLOY_KEY=<production deploy key>
```

Notes:

- `VITE_CONVEX_URL` is required by the Vite frontend at build/runtime.
- The Static Hosting CLI `--build` flag sets the correct `VITE_CONVEX_URL` for the target deployment.
- Do not run `npm run build` separately before `upload --build --prod`; the docs warn this can bake the dev Convex URL into the production bundle.
- `VITE_CONVEX_SITE_URL` is useful for knowing the hosted site URL, but the Static Hosting component itself serves through Convex HTTP actions and storage.

## Verification Steps

Run these before considering setup complete:

```bash
npm run lint
npm run build
npm run deploy:static:dev
npx convex run staticHosting:listAssets '{"limit":10}' --typecheck=disable --codegen=disable
```

Expected results:

- `npm run lint` exits with no errors.
- `npm run build` exits with no TypeScript or Vite errors.
- `npm run deploy:static:dev` builds with the target `VITE_CONVEX_URL` and uploads files.
- `staticHosting:listAssets` returns records for `/index.html`, the built JS bundle, the built CSS bundle, and public assets.

Production verification:

```bash
npx convex login
npm run deploy
```

Then open:

```text
https://your-deployment.convex.site
```

If the deployment fails with an auth error, log in with `npx convex login` or configure `CONVEX_DEPLOY_KEY` in CI.
