import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const todoReturn = v.object({
  _id: v.id("todos"),
  _creationTime: v.number(),
  text: v.string(),
  completed: v.boolean(),
  trashed: v.boolean(),
  createdAt: v.number(),
  deletedAt: v.optional(v.number()),
  updatedAt: v.optional(v.number()),
});

const MAX_TODO_TEXT_LENGTH = 180;

export const list = query({
  args: {},
  returns: v.array(todoReturn),
  handler: async (ctx) => {
    return await ctx.db
      .query("todos")
      .withIndex("by_trashed_and_created", (q) => q.eq("trashed", false))
      .order("desc")
      .collect();
  },
});

export const listTrash = query({
  args: {},
  returns: v.array(todoReturn),
  handler: async (ctx) => {
    return await ctx.db
      .query("todos")
      .withIndex("by_trashed_and_created", (q) => q.eq("trashed", true))
      .order("desc")
      .collect();
  },
});

export const create = mutation({
  args: {
    text: v.string(),
  },
  returns: v.id("todos"),
  handler: async (ctx, args) => {
    const text = args.text.trim();
    if (text.length === 0) {
      throw new Error("Todo text is required");
    }
    if (text.length > MAX_TODO_TEXT_LENGTH) {
      throw new Error(`Todo text must be ${MAX_TODO_TEXT_LENGTH} characters or fewer`);
    }

    return await ctx.db.insert("todos", {
      text,
      completed: false,
      trashed: false,
      createdAt: Date.now(),
    });
  },
});

export const toggle = mutation({
  args: {
    id: v.id("todos"),
  },
  returns: v.id("todos"),
  handler: async (ctx, args) => {
    const todo = await ctx.db.get(args.id);
    if (!todo) {
      throw new Error("Todo not found");
    }

    await ctx.db.patch(args.id, {
      completed: !todo.completed,
      updatedAt: Date.now(),
    });

    return args.id;
  },
});

export const remove = mutation({
  args: {
    id: v.id("todos"),
  },
  returns: v.id("todos"),
  handler: async (ctx, args) => {
    const todo = await ctx.db.get(args.id);
    if (!todo) {
      throw new Error("Todo not found");
    }

    await ctx.db.patch(args.id, {
      trashed: true,
      deletedAt: Date.now(),
      updatedAt: Date.now(),
    });
    return args.id;
  },
});

export const restore = mutation({
  args: {
    id: v.id("todos"),
  },
  returns: v.id("todos"),
  handler: async (ctx, args) => {
    const todo = await ctx.db.get(args.id);
    if (!todo) {
      throw new Error("Todo not found");
    }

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
    const trashedTodos = await ctx.db
      .query("todos")
      .withIndex("by_trashed_and_created", (q) => q.eq("trashed", true))
      .collect();

    for (const todo of trashedTodos) {
      await ctx.db.delete(todo._id);
    }

    return trashedTodos.length;
  },
});
