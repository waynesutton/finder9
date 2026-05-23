import { internalMutation } from "./_generated/server";

export const wipeAll = internalMutation({
  args: {},
  handler: async (ctx) => {
    const [todos, stickyNotes, textEditors] = await Promise.all([
      ctx.db.query("todos").collect(),
      ctx.db.query("stickyNotes").collect(),
      ctx.db.query("textEditors").collect(),
    ]);

    await Promise.all([
      ...todos.map((todo) => ctx.db.delete(todo._id)),
      ...stickyNotes.map((note) => ctx.db.delete(note._id)),
      ...textEditors.map((editor) => ctx.db.delete(editor._id)),
    ]);

    return todos.length + stickyNotes.length + textEditors.length;
  },
});
