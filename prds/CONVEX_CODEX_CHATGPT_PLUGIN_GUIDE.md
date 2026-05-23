# Using the Convex Codex/ChatGPT Plugin

This guide explains when to use the Convex app/plugin, when to use Convex skills, and how to prompt Codex or ChatGPT clearly.

## Short Version

Use the **Convex app/plugin** when you want Codex or ChatGPT to call Convex-specific tools, such as adding Convex to a project, starting a Convex app, or getting Convex architecture/scaling guidance.

Use **Convex skills** when you want Codex to follow a repeatable implementation workflow, such as designing schemas, writing functions, setting up auth, planning migrations, or applying Convex best practices inside a repo.

Use **plain language with no prefix** when you do not care which mechanism is used. Codex can choose available tools and skills based on the task.

## What Each Invocation Means

| Syntax | Usually means | Use it for | Avoid it when |
| --- | --- | --- | --- |
| `@Convex` | ChatGPT/Codex app or plugin mention | Explicitly asking the Convex app/plugin to help | You only need local implementation guidance from a skill |
| `/convex` | Slash command or workflow, depending on the UI | UI-provided command flows, if present | You are not sure what command it maps to |
| `$convex-*` or `$schema-builder` | Codex skill mention | Forcing a specific skill/workflow | You want the external Convex app/plugin |
| No prefix | Natural-language request | Letting Codex decide the best tools/skills | You need to prove the plugin itself was invoked |

Important: picker UI labels can be ambiguous. If multiple rows say "Convex", check the inserted chip/text or ask Codex to confirm which tool or skill it used.

## When To Use `@Convex`

Use `@Convex` when the user intent is about Convex as an external product/tool integration:

- Add Convex to an existing app.
- Start or scaffold a new Convex app.
- Ask for Convex deployment or setup guidance.
- Ask for Convex scaling or architecture review.
- Confirm what Convex-specific app/plugin tools are available in the current session.

Example prompts:

```text
@Convex add Convex to this Vite React project and tell Codex the exact wiring it should implement.
```

```text
@Convex review this app shape for Convex scaling risks: multi-tenant CRM with activity feeds and file uploads.
```

```text
Use the Convex app/plugin to get the setup path, then implement it in this repo.
```

## When To Use Convex Skills

Use Convex skills when you want implementation discipline inside Codex. Skills are instructions and resources that Codex can load when useful. The official Codex docs say Codex can invoke skills explicitly with `$` in CLI/IDE, or implicitly when the task matches the skill description.

Common Convex skills:

- `$schema-builder`: design or modify `convex/schema.ts`.
- `$function-creator`: create Convex queries, mutations, and actions.
- `$auth-setup`: implement auth, identity mapping, and access control.
- `$migration-helper`: plan and execute schema/data migrations.
- `$convex-realtime`: use reactive query and pagination patterns.
- `$convex-quickstart`: initialize a Convex backend from scratch.

Example prompts:

```text
Use $schema-builder and $function-creator to add projects and tasks tables with queries and mutations.
```

```text
Use $auth-setup to add Convex auth and restrict todos to the current user.
```

```text
Use $migration-helper to add a required status field to existing tasks without breaking old data.
```

## When To Use Both

Use both when you want the Convex app/plugin for product-specific setup guidance and skills for repo implementation.

Example:

```text
Use @Convex plus $schema-builder and $function-creator to add Convex to this Vite React app and implement a shared todos database.
```

Recommended flow:

1. Ask the Convex app/plugin for setup or architecture guidance.
2. Ask Codex to inspect the repo.
3. Use Convex skills to implement schema, functions, auth, migrations, or realtime behavior.
4. Ask Codex to run `npx convex dev --once`, `npm run build`, and relevant tests.

## When To Use No Prefix

Use no prefix for normal coding work when routing does not matter:

```text
Add Convex-backed todos to this React/Vite app.
```

```text
Make this app use Convex as the database and verify it in the browser.
```

This is usually enough. Codex can inspect available tools and skills and choose the right combination.

## When Not To Use The Convex App/Plugin

Do not rely on `@Convex` for tasks that are purely local and do not need the external app/tool:

- CSS-only UI changes.
- Refactoring React components.
- Fixing TypeScript errors unrelated to Convex.
- Writing tests for already-created Convex functions.
- Explaining local code after implementation.

Better prompt:

```text
Update the todo UI styling only. Do not change Convex schema or functions.
```

## When Not To Use Convex Skills

Do not force a skill when it would over-constrain the work:

- Quick one-line fixes.
- General product brainstorming.
- Questions about the ChatGPT app directory or workspace app permissions.
- Cases where you specifically need the Convex app/plugin tools to run.

Better prompt:

```text
Use the Convex app/plugin to confirm the recommended setup path for a Vite React app.
```

## How To Ask Codex To Confirm What It Used

Use this when debugging picker ambiguity:

```text
Before editing, tell me whether you are using the Convex app/plugin, a Convex skill, both, or neither.
```

Or:

```text
Use the Convex app/plugin if available. If you instead use a local skill, say which skill and why.
```

Or:

```text
List the Convex-related tools and skills visible in this Codex session, then proceed with the best option.
```

## Prompt Templates

### Add Convex To An Existing App

```text
Use @Convex to get the setup path, then implement it in this repo.

Stack: Vite React TypeScript.
Goal: Convex is the database.
Build: create schema, queries, mutations, provider wiring, and a working UI.
Verify: run Convex once to regenerate types, run lint/build, and browser-test the main flow.
```

### Build A New Feature With Convex

```text
Use $schema-builder and $function-creator.

Add [feature] backed by Convex.
Data model: [tables/fields if known].
UI behavior: [screens/actions].
Access control: [public/shared or per-user].
Verify: run typecheck/build and exercise the core flow.
```

### Review Convex Architecture

```text
Use @Convex for scaling guidance and inspect the repo before answering.

Review this Convex architecture for indexes, query shape, pagination, realtime behavior, and likely bottlenecks.
Give findings first, with file references.
```

### Avoid Tool Ambiguity

```text
Use the Convex app/plugin, not just local Convex skills, for setup guidance.
Then use $schema-builder and $function-creator for implementation.
Confirm which were used in the final summary.
```

## Verification Links

- [Codex prompting docs](https://developers.openai.com/codex/prompting): prompts describe what you want Codex to do; Codex works in a loop with file reads, edits, and tool calls, and quality improves when prompts include validation steps.
- [Codex skills docs](https://developers.openai.com/codex/skills): skills can be invoked explicitly with `$` in CLI/IDE or implicitly by matching the task description.
- [Codex MCP docs](https://developers.openai.com/codex/mcp): MCP connects Codex to third-party tools and context; plugin-provided MCP servers can bundle tool access.
- [Codex plugins docs](https://developers.openai.com/codex/plugins): plugins package Codex capabilities such as skills, MCP servers, and related resources.
- [Apps in ChatGPT](https://help.openai.com/articles/11487775-connectors-in-chatgpt): ChatGPT apps are listed in the app directory and can be invoked with `@` mentions or from the tools menu.
- [Using Codex with your ChatGPT plan](https://help.openai.com/en/articles/11369540-codex-in-chatgpt): workspace app/plugin controls apply across ChatGPT and Codex surfaces.

## Recommended Team Guidance

For Convex team demos or docs, use this simple rule:

```text
Use @Convex for product/tool integration.
Use $convex-related skills for implementation workflows.
Use both for real repo work.
Use no prefix when you want Codex to choose.
```

The most reliable prompt is explicit:

```text
Use the Convex app/plugin for setup guidance, then use $schema-builder and $function-creator to implement the backend. Tell me which tools/skills you used.
```
