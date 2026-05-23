import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const color = v.union(v.literal("yellow"), v.literal("blue"), v.literal("green"));
const MAX_STICKY_TEXT_LENGTH = 2000;

const stickyReturn = v.object({
  _id: v.id("stickyNotes"),
  _creationTime: v.number(),
  text: v.string(),
  color,
  trashed: v.boolean(),
  createdAt: v.number(),
  deletedAt: v.optional(v.number()),
  updatedAt: v.optional(v.number()),
});

export const list = query({
  args: {},
  returns: v.array(stickyReturn),
  handler: async (ctx) => {
    return await ctx.db
      .query("stickyNotes")
      .withIndex("by_trashed_and_created", (q) => q.eq("trashed", false))
      .order("desc")
      .collect();
  },
});

export const listTrash = query({
  args: {},
  returns: v.array(stickyReturn),
  handler: async (ctx) => {
    return await ctx.db
      .query("stickyNotes")
      .withIndex("by_trashed_and_created", (q) => q.eq("trashed", true))
      .order("desc")
      .collect();
  },
});

export const create = mutation({
  args: { color },
  returns: v.id("stickyNotes"),
  handler: async (ctx, args) => {
    return await ctx.db.insert("stickyNotes", {
      text: "",
      color: args.color,
      trashed: false,
      createdAt: Date.now(),
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("stickyNotes"),
    text: v.optional(v.string()),
    color: v.optional(color),
  },
  returns: v.id("stickyNotes"),
  handler: async (ctx, args) => {
    if (args.text !== undefined && args.text.length > MAX_STICKY_TEXT_LENGTH) {
      throw new Error(`Sticky notes must be ${MAX_STICKY_TEXT_LENGTH} characters or fewer`);
    }

    await ctx.db.patch(args.id, {
      ...(args.text !== undefined ? { text: args.text } : {}),
      ...(args.color !== undefined ? { color: args.color } : {}),
      updatedAt: Date.now(),
    });
    return args.id;
  },
});

export const remove = mutation({
  args: { id: v.id("stickyNotes") },
  returns: v.id("stickyNotes"),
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
  args: { id: v.id("stickyNotes") },
  returns: v.id("stickyNotes"),
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      trashed: false,
      deletedAt: undefined,
      updatedAt: Date.now(),
    });
    return args.id;
  },
});

export const emptyTrash = mutation({
  args: {},
  returns: v.number(),
  handler: async (ctx) => {
    const trashedNotes = await ctx.db
      .query("stickyNotes")
      .withIndex("by_trashed_and_created", (q) => q.eq("trashed", true))
      .collect();

    await Promise.all(trashedNotes.map((note) => ctx.db.delete(note._id)));

    return trashedNotes.length;
  },
});
