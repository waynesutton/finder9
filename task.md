# Tasks

## to do

No active tasks.

## completed

- 2026-05-23 19:52 UTC: Added Ask Finder abuse protection with a 3-per-minute anonymous visitor rate limit, prompt and public input caps, and AI provider quota warnings. Verified with `npm run lint`, `npm run build`, and `npx convex dev --once`. See `prds/ask-finder-rate-limit-security.md`.
- 2026-05-23 19:50 UTC: Replaced the starter README with Finder9 app, stack, Convex architecture, setup, scripts, and key file documentation. Verified with `npm run lint` and `npm run build`. See `prds/readme-app-docs.md`.
- 2026-05-23 19:42 UTC: Changed Ask Finder `Clear Chat` to match the same Mac OS 9 Finder pill button styling as `Expand`. Verified with `npm run lint` and `npm run build`. See `prds/ask-clear-chat-control.md`.
- 2026-05-23 19:36 UTC: Added a Mac OS 9 Finder-style `Clear Chat` control next to Ask Finder `Expand` that resets the local thread. Verified with `npm run lint` and `npm run build`. See `prds/ask-clear-chat-control.md`.
- 2026-05-23 19:34 UTC: Added Mac OS 9 Finder-style hover/focus tooltips to the Ask Finder shortcut icons. Verified with `npm run lint` and `npm run build`. See `prds/ask-icon-tooltips.md`.
- 2026-05-23 19:32 UTC: Fixed sticky note and text editor typing stability with local draft fields, debounced Convex saves, and Grammarly opt-out attributes. Verified with `npm run lint` and `npm run build`. See `prds/editor-typing-stability.md`.
- 2026-05-23 19:26 UTC: Added a built-in read-only `Stack` document with a draggable desktop icon, movable/resizable text editor window, GitHub repo link, and app stack explanation. Verified with `npm run lint` and `npm run build`. See `prds/stack-readonly-doc.md`.
- 2026-05-23 19:23 UTC: Fixed Mac OS 9-style scrollbars and resize corners across app windows with shared CSS for Todo, Trash, Ask Finder, Link Launcher, sticky notes, and text editors. Verified with `npm run lint` and `npm run build`. See `prds/mac-scrollbars-resize-corners.md`.
- 2026-05-23 19:20 UTC: Added Open Graph/Twitter metadata using the provided screenshot, SEO/geo/AEO tags, JSON-LD, and a Finder-style SVG favicon. Verified with `npm run lint` and `npm run build`. See `prds/social-metadata-favicon.md`.
- 2026-05-23 19:19 UTC: Installed `@convex-dev/eslint-plugin` and enabled Convex's recommended ESLint flat config. Verified with `npm run lint` and `npm run build`. See `prds/convex-eslint-plugin.md`.
- 2026-05-23 19:13 UTC: Moved the `convex.dev` hard-drive icon to the first desktop position and changed it to the same button-based movable icon pattern as the other desktop icons. Verified with `npm run lint` and `npm run build`. See `prds/convex-desktop-icon-order.md`.
- 2026-05-23 19:11 UTC: Changed Old Browser into a link preview and external launcher so links open reliably without iframe-blocking failures. Verified with `npm run lint` and `npm run build`. See `prds/browser-link-launcher.md`.
- 2026-05-23 19:08 UTC: Added Finder-style close controls for Ask Finder chat: title-bar close button and Escape key close behavior. Verified with `npm run lint` and `npm run build`. See `prds/ask-finder-chat-window.md`.
- 2026-05-23 19:05 UTC: Improved Ask Finder chat with a wider repositionable panel, expand/compact control, resize handle, and threaded message grouping. Verified with `npm run lint`, `npm run build`, and localhost HTTP check. See `prds/ask-finder-chat-window.md`.
- 2026-05-22 22:43 UTC: Upgraded Ask Finder to the Convex Agent component with persisted read-only threads, saved user prompts, streamed assistant deltas, `useUIMessages` rendering, and old-browser link buttons. Verified with `npx convex dev --once`, `npm run lint`, `npm run build`, and localhost HTTP check. See `prds/spotlight-ask-ai.md`.
- 2026-05-22 22:10 UTC: Replaced the Ask Finder placeholder with a Convex action that uses `OPENAI_API_KEY`, sends current Finder data to the OpenAI Responses API, and returns answer/link data to the Mac OS 9 UI. Verified with `npm run lint` and `npm run build`. See `prds/spotlight-ask-ai.md`.
- 2026-05-22 20:28 UTC: Fixed and verified browser window resizing by raising the resize handle above the embedded page. Verified with `npm run lint`, `npm run build`, and browser resize drag checks. See `prds/old-browser-surfing.md`.
- 2026-05-22 20:25 UTC: Added a draggable Mac OS X 10.3-style browser icon/window so Ask Finder links and URLs can open in-app. Verified with `npm run lint`, `npm run build`, and browser checks. See `prds/old-browser-surfing.md`.
- 2026-05-22 20:21 UTC: Created a step-by-step Convex Cloud Static Hosting deployment guide using the existing setup checklist. See `CONVEX_CLOUD_STATIC_HOSTING_GUIDE.md`.
- 2026-05-22 20:18 UTC: Mobile-optimized the Finder desktop, added responsive icon repositioning on resize, and replaced the top-left mark with the provided Convex symbol. Verified with `npm run lint`, `npm run build`, and browser viewport checks. See `prds/mobile-responsive-desktop.md`.
- 2026-05-22 18:44 UTC: Split menu bar actions so Note creates an editor, Sticky creates a sticky, Todo opens the Todo Folder, and renamed/restyled the desktop sticky launcher. Verified with `npm run lint`, `npm run build`, and browser checks. See `prds/menu-launcher-actions.md`.
- 2026-05-22 18:35 UTC: Polished the Ask Finder UI into a slimmer Spotlight-style row with circular shortcuts and no default helper panel. Verified with `npm run lint`, `npm run build`, and browser checks. See `prds/spotlight-ask-ai.md`.
- 2026-05-22 18:27 UTC: Added centered Mac OS Spotlight-style Ask AI box and made Todo Folder closed by default. Verified with `npm run lint`, `npm run build`, and browser checks. See `prds/spotlight-ask-ai.md`.
- 2026-05-22 18:19 UTC: Removed the diagonal handle from the menu bar search icon so it renders as a simple circle. Verified with `npm run lint` and `npm run build`.
- 2026-05-22 18:18 UTC: Restyled desktop icons to look more like Mac OS 9 Finder resource icons with shaded folders, drive, Trash, document, and pencil artwork. Verified with `npm run lint`, `npm run build`, and browser screenshot checks.
- 2026-05-22 18:14 UTC: Made all desktop icons draggable while preserving click actions for Todo Folder, convex.dev, Trash, New Note, and New Editor. Verified with `npm run lint`, `npm run build`, and browser icon checks.
- 2026-05-22 18:07 UTC: Wired File, Edit, View, Special, Note, Sticky, and Todo menu labels to open the Todo Folder. Verified with `npm run lint`, `npm run build`, and browser menu checks. See `prds/menu-todo-shortcuts.md`.
- 2026-05-22 17:49 UTC: Improved font readability and enabled antialiasing while preserving Mac OS 9 Finder styling. Verified with `npm run lint`, `npm run build`, and browser checks. See `prds/font-readability-polish.md`.
- 2026-05-22 17:36 UTC: Polished Finder search icon and clock widget contrast/readability. Verified with `npm run lint`, `npm run build`, and browser checks. See `prds/search-clock-ui-polish.md`.
- 2026-05-22 17:30 UTC: Added Convex-powered Finder search and restyled the cron clock as a Mac widget. Verified with `npm run lint`, `npm run build`, and browser search checks. See `prds/search-clock-widget.md`.
- 2026-05-22 16:06 UTC: Added bottom-right Mac OS 9-style `Built with Convex` and `Built with Codex` link icons. Verified with `npm run lint`, `npm run build`, and browser checks.
- 2026-05-22 16:00 UTC: Added draggable closed document icons, removed LaserWriter, linked Help to Convex docs, and added Todo Folder desktop open/close. Verified with `npm run lint`, `npm run build`, and browser checks. See `prds/desktop-docs-links.md`.
- 2026-05-22 08:55 UTC: Replaced the HD01 desktop drive with a Mac OS 9-style `convex.dev` hard-drive link, set text editor content to black Comic Sans, and verified sticky/editor close and move affordances. Verified with `npm run lint`, `npm run build`, and browser checks.
- 2026-05-22 07:39 UTC: Added sticky notes, text editors with Presence, hourly cron wipe, and clock/countdown widget. Verified with `npx convex dev --once`, `npm run lint`, `npm run build`, and browser checks. See `prds/sticky-editors-presence-cron.md`.
- 2026-05-22 07:06 UTC: Added bottom-right resize behavior for Todo Folder and Trash Finder windows. Verified with `npm run lint`, `npm run build`, and browser resize checks. See `prds/resizable-finder-windows.md`.
- 2026-05-22 06:49 UTC: Added draggable Mac OS 9 Finder windows for Todo Folder and Trash. Verified with `npm run lint`, `npm run build`, and browser drag/Trash flow checks. See `prds/draggable-finder-windows.md`.
