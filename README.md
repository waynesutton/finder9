# Finder9

Finder9 is a Mac OS 9-inspired Convex app for todos, sticky notes, shared text documents, Finder search, Trash, and an Ask Finder chat.

GitHub repo: [waynesutton/finder9](https://github.com/waynesutton/finder9)

## what it does

- Opens a Finder-style desktop with draggable icons, windows, resize handles, title bars, scrollbars, and a Trash can.
- Stores todos, sticky notes, and editable text documents in Convex.
- Lets visitors create, edit, move, close, restore, and trash demo items.
- Shows editor Presence so active document rooms feel live.
- Searches todos, stickies, and text documents with Convex search indexes.
- Runs Ask Finder as a read-only Agent chat that can explain the app and answer with useful links.
- Includes a read-only `Stack` text document inside the desktop that explains the app from within the app.
- Resets demo data every hour with a Convex cron job so the public desktop stays clean.
- Deploys the frontend with Convex Static Hosting.

## stack

- React 19
- Vite 8
- TypeScript 6
- Convex database, queries, mutations, actions, HTTP routes, scheduler, and cron jobs
- `@convex-dev/agent` for Ask Finder chat threads and streamed responses
- `@convex-dev/presence` for shared editor activity
- `@convex-dev/static-hosting` for Convex-hosted frontend deploys
- Convex full text search indexes for Finder search
- AI SDK and `@ai-sdk/openai` for the OpenAI model connection
- CSS for the Mac OS 9 Finder-inspired interface
- Codex for app design, implementation, verification, and docs updates

## how it works with Convex

The React app subscribes to Convex queries through `convex/react`, so Finder windows update when todos, sticky notes, text documents, Trash state, Agent messages, or Presence data change.

User actions call Convex mutations for creating, editing, trashing, restoring, and permanently deleting demo records. Ask Finder saves prompts into an Agent thread, schedules a server-side response, and streams assistant messages back to the UI.

Convex also runs the hourly cleanup job:

```ts
crons.interval("wipe demo desktop every hour", { hours: 1 }, internal.maintenance.wipeAll);
```

The built-in `Stack` document is local read-only app content, so it remains available after each cron reset.

## getting started

Install dependencies:

```bash
npm install
```

Run Convex:

```bash
npx convex dev
```

Run the Vite dev server:

```bash
npm run dev
```

Open the local URL printed by Vite.

## ask finder env

Ask Finder needs an OpenAI key in the Convex deployment:

```bash
npx convex env set OPENAI_API_KEY sk-...
```

Optional model override:

```bash
npx convex env set OPENAI_MODEL gpt-5-mini
```

Without `OPENAI_API_KEY`, Ask Finder stores a message telling the visitor that the key is missing.

## scripts

```bash
npm run dev
npm run lint
npm run build
npm run preview
npm run deploy
npm run deploy:static
npm run deploy:static:dev
```

`npm run deploy` uses Convex Static Hosting. `npm run deploy:static` uploads a production static build, and `npm run deploy:static:dev` uploads a dev static build.

## key files

- `src/App.tsx`: Finder desktop UI, Stack document copy, Ask Finder panel, desktop windows, and Convex wiring.
- `src/App.css`: Mac OS 9 Finder-inspired visual system.
- `convex/schema.ts`: Tables and search indexes.
- `convex/askAi.ts`: Ask Finder Agent setup, thread handling, context gathering, and streaming response action.
- `convex/crons.ts`: Hourly demo reset schedule.
- `convex/convex.config.ts`: Agent, Presence, and Static Hosting component registration.
- `convex/http.ts`: Static Hosting HTTP routes.
