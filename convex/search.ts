import { query } from "./_generated/server";
import { v } from "convex/values";

const result = v.object({
  id: v.string(),
  kind: v.union(v.literal("todo"), v.literal("sticky"), v.literal("editor")),
  title: v.string(),
  preview: v.string(),
});

const preview = (text: string) => {
  const normalized = text.trim().replace(/\s+/g, " ");
  return normalized.length > 96 ? `${normalized.slice(0, 93)}...` : normalized;
};

const MAX_SEARCH_LENGTH = 80;

export const find = query({
  args: { query: v.string() },
  returns: v.array(result),
  handler: async (ctx, args) => {
    const search = args.query.trim().slice(0, MAX_SEARCH_LENGTH);
    if (search.length === 0) {
      return [];
    }

    const [todos, stickyNotes, editorTitles, editorContents] = await Promise.all([
      ctx.db
        .query("todos")
        .withSearchIndex("search_text", (q) => q.search("text", search).eq("trashed", false))
        .take(8),
      ctx.db
        .query("stickyNotes")
        .withSearchIndex("search_text", (q) => q.search("text", search).eq("trashed", false))
        .take(8),
      ctx.db
        .query("textEditors")
        .withSearchIndex("search_title", (q) => q.search("title", search).eq("trashed", false))
        .take(8),
      ctx.db
        .query("textEditors")
        .withSearchIndex("search_content", (q) =>
          q.search("content", search).eq("trashed", false),
        )
        .take(8),
    ]);

    const editorResults = new Map<string, (typeof editorTitles)[number]>();
    for (const editor of [...editorTitles, ...editorContents]) {
      editorResults.set(editor._id, editor);
    }

    return [
      ...todos.map((todo) => ({
        id: todo._id,
        kind: "todo" as const,
        title: todo.text,
        preview: todo.completed ? "Completed todo" : "Open todo",
      })),
      ...stickyNotes.map((note) => ({
        id: note._id,
        kind: "sticky" as const,
        title: note.text || "Sticky Note",
        preview: `${note.color} sticky note`,
      })),
      ...[...editorResults.values()].map((editor) => ({
        id: editor._id,
        kind: "editor" as const,
        title: editor.title,
        preview: preview(editor.content || "Text editor document"),
      })),
    ].slice(0, 16);
  },
});
