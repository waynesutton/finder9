import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const MAX_EDITOR_TITLE_LENGTH = 80;
const MAX_EDITOR_CONTENT_LENGTH = 8000;

const editorReturn = v.object({
  _id: v.id("textEditors"),
  _creationTime: v.number(),
  title: v.string(),
  content: v.string(),
  trashed: v.boolean(),
  createdAt: v.number(),
  deletedAt: v.optional(v.number()),
  updatedAt: v.optional(v.number()),
});

export const list = query({
  args: {},
  returns: v.array(editorReturn),
  handler: async (ctx) => {
    return await ctx.db
      .query("textEditors")
      .withIndex("by_trashed_and_created", (q) => q.eq("trashed", false))
      .order("desc")
      .collect();
  },
});

export const listTrash = query({
  args: {},
  returns: v.array(editorReturn),
  handler: async (ctx) => {
    return await ctx.db
      .query("textEditors")
      .withIndex("by_trashed_and_created", (q) => q.eq("trashed", true))
      .order("desc")
      .collect();
  },
});

export const create = mutation({
  args: {},
  returns: v.id("textEditors"),
  handler: async (ctx) => {
    const now = Date.now();
    return await ctx.db.insert("textEditors", {
      title: "Untitled Document",
      content: "",
      trashed: false,
      createdAt: now,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("textEditors"),
    title: v.optional(v.string()),
    content: v.optional(v.string()),
  },
  returns: v.id("textEditors"),
  handler: async (ctx, args) => {
    const title =
      args.title !== undefined ? args.title.trim().slice(0, MAX_EDITOR_TITLE_LENGTH) : undefined;

    if (args.content !== undefined && args.content.length > MAX_EDITOR_CONTENT_LENGTH) {
      throw new Error(`Text documents must be ${MAX_EDITOR_CONTENT_LENGTH} characters or fewer`);
    }

    await ctx.db.patch(args.id, {
      ...(title !== undefined ? { title: title || "Untitled" } : {}),
      ...(args.content !== undefined ? { content: args.content } : {}),
      updatedAt: Date.now(),
    });
    return args.id;
  },
});

export const emptyTrash = mutation({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    const trashedEditors = await ctx.db
      .query("textEditors")
      .withIndex("by_trashed_and_created", (q) => q.eq("trashed", true))
      .collect();

    await Promise.all(trashedEditors.map((editor) => ctx.db.delete(editor._id)));

    return trashedEditors.length;
  },
});

export const remove = mutation({
  args: { id: v.id("textEditors") },
  returns: v.id("textEditors"),
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      trashed: true,
      deletedAt: Date.now(),
      updatedAt: Date.now(),
    });
    return args.id;
  },
});

export const restore = mutation({
  args: { id: v.id("textEditors") },
  returns: v.id("textEditors"),
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      trashed: false,
      deletedAt: undefined,
      updatedAt: Date.now(),
    });
    return args.id;
  },
});
