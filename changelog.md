# Changelog

All notable changes to this project will be documented in this file.

## Unreleased

### Added

- Ask Finder abuse protection with a server-side anonymous visitor rate limit of 3 prompts per minute, prompt length limits, and clear provider quota/rate-limit warnings.
- Public demo input caps for todos, sticky notes, text documents, and Finder search.
- Finder9 README covering what the app does, the React/Vite/TypeScript/Convex stack, Convex Agent/Presence/Search/Static Hosting usage, hourly cron reset, setup, scripts, and key files.
- Mac OS 9 Finder-style `Clear Chat` control for resetting the visible Ask Finder thread.
- Mac OS 9 Finder-style tooltips for the Ask Finder shortcut icons.
- Built-in read-only `Stack` document with a draggable desktop icon, movable/resizable editor window, GitHub repo link, and app stack explanation.
- SEO, geo, Open Graph, Twitter large-image, and JSON-LD metadata for Ask Finder.
- Open Graph preview image generated from the app screenshot.
- Finder-style SVG favicon replacing the default Vite icon.
- Convex recommended ESLint rules through `@convex-dev/eslint-plugin`.
- Old Browser link preview and `Open in New Tab` launcher for reliable external link handling.
- Mac OS Finder 9-style Ask Finder chat close control and Escape-key close behavior.
- Wider Ask Finder chat panel with title-bar repositioning, expand/compact control, bottom-right resize handle, and threaded prompt/response groups.
- Convex Agent-backed Ask Finder chat with persisted read-only threads, saved prompt messages, streamed assistant deltas, and React `useUIMessages` rendering.
- Agent component registration and AI SDK dependencies for OpenAI-backed chat generation.
- Ask Finder context gathering for current todos, stickies, and text editor documents.
- Mac OS X 10.3-style old browser with draggable desktop icon, movable/resizable window, address bar, iframe surf area, and Ask Finder link launching.
- Step-by-step Convex Cloud Static Hosting deployment guide for this app.
- Ask Finder response transcript styling for the Mac OS 9 Spotlight chat surface.
- Convex symbol asset for the top-left Finder menu mark.
- Responsive desktop icon repositioning and viewport clamping for mobile/tablet resizing.
- Distinct menu launchers: Note creates a text editor, Sticky creates a sticky note, and Todo opens the Todo Folder.
- Centered Mac OS Spotlight-style Ask AI box for future Convex/OpenAI integration.
- More Mac OS 9 Finder-like desktop icon artwork for folders, documents, the hard drive link, Trash, and note creation.
- Draggable desktop icons for Todo Folder, convex.dev, Trash, New Note, and New Editor.
- Note, Sticky, and Todo menu bar labels that open the Todo Folder.
- Finder-style menu search icon and panel powered by Convex full text search.
- Convex search indexes and query support for todos, sticky notes, and text editor documents.
- Bottom-right Mac OS 9-style `Built with Convex` and `Built with Codex` link icons.
- Todo Folder desktop icon that opens and closes the Finder folder window.
- Draggable closed sticky note and text editor document icons.
- Mac OS 9-style desktop hard-drive link to `convex.dev`.
- Mac OS 9-style sticky notes with yellow, blue, and green variants, movable note windows, close/reopen behavior, and Trash integration.
- Multiple Mac OS 9 text editor windows with draggable/resizable behavior and Convex Presence room indicators.
- Hourly Convex cron cleanup for todos, sticky notes, and text editor documents.
- Bottom-left Mac OS 9 clock widget with a Comic Sans countdown explaining the next hourly reset.
- Resizable bottom-right Mac OS 9 Finder handles for Todo Folder and Trash windows.
- Draggable Mac OS 9 Finder-style Todo Folder and Trash windows with independent stacking.

### Fixed

- Ask Finder `Clear Chat` now matches the `Expand` pill button styling.
- Sticky note and text editor typing no longer repaints stale Convex values over the user's active draft.
- Editable note/editor fields now opt out of Grammarly injection to reduce extension-side field interference.
- Mac OS 9-style scrollbars and resize corners now use shared Finder-like styling across app windows.
- Moved the `convex.dev` hard-drive icon to the first desktop position and made it use the same button-based desktop icon interaction as the other icons.
- Old Browser no longer appears broken when modern sites block iframe embedding.
- Ask Finder response layout now better fits below the Spotlight box and shortcut icons for long Agent replies.
- Ask Finder now uses Agent threads and streamed message deltas instead of the temporary one-shot OpenAI action.
- Ask Finder now calls Convex/OpenAI instead of showing the old staged-locally placeholder after submit.
- Browser resize handle now stays visible and draggable above the embedded page.
- Improved mobile/tablet layout spacing so desktop icons, Ask Finder, clock, and footer badges avoid overlap and horizontal overflow.
- Renamed the desktop sticky launcher to `New Sticky` and restyled it as a sticky note instead of a document with pencil.
- Improved the Ask Finder UI with a slimmer Spotlight-style input, round shortcut buttons, and response text that only appears after submit.
- Todo Folder now starts closed by default so the desktop opens cleanly.
- Removed the diagonal handle from the menu bar search icon so it appears as a simple circle.
- Desktop icon clicks now ignore drag gestures so moving icons does not trigger open/create/link actions.
- File, Edit, View, and Special menu bar labels now open the Todo Folder instead of acting as inert menu text.
- Improved readability by enabling antialiased font rendering and using smoother Finder-style system font fallbacks.
- Tightened the Finder search menu icon so it stays inside the menu bar next to Help.
- Improved the clock widget contrast with white clock-case text and shorter reset copy.
- Restyled the hourly wipe clock into a compact Mac-style widget with countdown text below it.
- Replaced the inert Help menu item with a link to `https://docs.convex.dev/`.
- Removed the unused LaserWriter desktop icon.
- Hid the old `HD01` desktop drive label and changed text editor body text to black Comic Sans.
- Empty Trash now permanently clears trashed todos, sticky notes, and text editor documents.
- Corrected the React call shape for the no-argument `emptyTrash` Convex mutation.
