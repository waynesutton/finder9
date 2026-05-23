import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  todos: defineTable({
    text: v.string(),
    completed: v.boolean(),
    trashed: v.boolean(),
    createdAt: v.number(),
    deletedAt: v.optional(v.number()),
    updatedAt: v.optional(v.number()),
  })
    .index("by_created", ["createdAt"])
    .index("by_trashed_and_created", ["trashed", "createdAt"])
    .searchIndex("search_text", {
      searchField: "text",
      filterFields: ["trashed"],
    }),
  stickyNotes: defineTable({
    text: v.string(),
    color: v.union(v.literal("yellow"), v.literal("blue"), v.literal("green")),
    trashed: v.boolean(),
    createdAt: v.number(),
    deletedAt: v.optional(v.number()),
    updatedAt: v.optional(v.number()),
  })
    .index("by_created", ["createdAt"])
    .index("by_trashed_and_created", ["trashed", "createdAt"])
    .searchIndex("search_text", {
      searchField: "text",
      filterFields: ["trashed"],
    }),
  textEditors: defineTable({
    title: v.string(),
    content: v.string(),
    trashed: v.boolean(),
    createdAt: v.number(),
    deletedAt: v.optional(v.number()),
    updatedAt: v.optional(v.number()),
  })
    .index("by_created", ["createdAt"])
    .index("by_trashed_and_created", ["trashed", "createdAt"])
    .searchIndex("search_title", {
      searchField: "title",
      filterFields: ["trashed"],
    })
    .searchIndex("search_content", {
      searchField: "content",
      filterFields: ["trashed"],
    }),
  askRateLimits: defineTable({
    key: v.string(),
    windowStart: v.number(),
    count: v.number(),
    updatedAt: v.number(),
  }).index("by_key", ["key"]),
});
