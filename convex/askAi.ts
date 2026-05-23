import { Agent, listUIMessages, syncStreams, vStreamArgs } from "@convex-dev/agent";
import { openai } from "@ai-sdk/openai";
import { paginationOptsValidator } from "convex/server";
import { v } from "convex/values";
import { components, internal } from "./_generated/api";
import { internalAction, internalQuery, mutation, query } from "./_generated/server";

declare const process: { env: Record<string, string | undefined> };

const contextItem = v.object({
  title: v.string(),
  detail: v.string(),
});

const finderContextReturn = v.object({
  todos: v.array(contextItem),
  stickyNotes: v.array(contextItem),
  textEditors: v.array(contextItem),
});

const sendReturn = v.object({
  threadId: v.string(),
});

const ASK_RATE_LIMIT_MAX = 3;
const ASK_RATE_LIMIT_WINDOW_MS = 60 * 1000;
const ASK_PROMPT_MAX_LENGTH = 1000;
const ASK_CLIENT_KEY_MAX_LENGTH = 160;
const ASK_THREAD_ID_MAX_LENGTH = 256;

const compactText = (value: string, length = 180) => {
  const text = value.trim().replace(/\s+/g, " ");
  return text.length > length ? `${text.slice(0, length - 3)}...` : text;
};

const getProviderWarning = (error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  const lower = message.toLowerCase();

  if (
    lower.includes("rate limit") ||
    lower.includes("429") ||
    lower.includes("quota") ||
    lower.includes("insufficient_quota") ||
    lower.includes("billing")
  ) {
    return "Ask Finder hit the AI provider rate limit or API key quota. Wait a bit, then try again. If this keeps happening, check the OPENAI_API_KEY billing and usage limits in Convex.";
  }

  return "Ask Finder could not reach the AI provider. Wait a moment, then try again.";
};

const modelId = process.env.OPENAI_MODEL ?? "gpt-5-mini";

const askFinderAgent = new Agent(components.agent, {
  name: "Ask Finder",
  languageModel: openai.responses(modelId),
  instructions:
    "You are Ask Finder inside a playful Mac OS 9-style Convex demo. Answer briefly, helpfully, and concretely. You are read-only: you may summarize, search, explain, and recommend links, but you must not claim you created, deleted, restored, edited, scheduled, deployed, or changed anything. Include full https URLs only when a link is genuinely useful.",
});

const systemWithContext = (finderContext: {
  todos: Array<{ title: string; detail: string }>;
  stickyNotes: Array<{ title: string; detail: string }>;
  textEditors: Array<{ title: string; detail: string }>;
}) =>
  `${askFinderAgent.options.instructions}

Current Finder data:
${JSON.stringify(finderContext, null, 2)}

Use this current data when the user asks about todos, sticky notes, or text editor documents.`;

export const getFinderContext = internalQuery({
  args: {},
  returns: finderContextReturn,
  handler: async (ctx) => {
    const [todos, stickyNotes, textEditors] = await Promise.all([
      ctx.db
        .query("todos")
        .withIndex("by_trashed_and_created", (q) => q.eq("trashed", false))
        .order("desc")
        .take(12),
      ctx.db
        .query("stickyNotes")
        .withIndex("by_trashed_and_created", (q) => q.eq("trashed", false))
        .order("desc")
        .take(12),
      ctx.db
        .query("textEditors")
        .withIndex("by_trashed_and_created", (q) => q.eq("trashed", false))
        .order("desc")
        .take(8),
    ]);

    return {
      todos: todos.map((todo) => ({
        title: compactText(todo.text, 96),
        detail: todo.completed ? "completed todo" : "open todo",
      })),
      stickyNotes: stickyNotes.map((note) => ({
        title: compactText(note.text || "Untitled sticky note", 96),
        detail: `${note.color} sticky note`,
      })),
      textEditors: textEditors.map((editor) => ({
        title: compactText(editor.title, 96),
        detail: compactText(editor.content || "Empty text editor document"),
      })),
    };
  },
});

export const sendMessage = mutation({
  args: {
    threadId: v.optional(v.string()),
    prompt: v.string(),
    clientKey: v.string(),
  },
  returns: sendReturn,
  handler: async (ctx, args) => {
    const prompt = args.prompt.trim();
    if (!prompt) {
      throw new Error("Ask Finder needs a prompt.");
    }
    if (prompt.length > ASK_PROMPT_MAX_LENGTH) {
      throw new Error(`Ask Finder prompts must be ${ASK_PROMPT_MAX_LENGTH} characters or fewer.`);
    }
    if (args.threadId !== undefined && args.threadId.length > ASK_THREAD_ID_MAX_LENGTH) {
      throw new Error("Ask Finder thread id is too long.");
    }

    const clientKey = args.clientKey.trim();
    if (
      clientKey.length < 8 ||
      clientKey.length > ASK_CLIENT_KEY_MAX_LENGTH ||
      !/^[a-zA-Z0-9:_-]+$/.test(clientKey)
    ) {
      throw new Error("Ask Finder needs a valid visitor key.");
    }

    const now = Date.now();
    const existingLimit = await ctx.db
      .query("askRateLimits")
      .withIndex("by_key", (q) => q.eq("key", clientKey))
      .first();

    if (!existingLimit) {
      await ctx.db.insert("askRateLimits", {
        key: clientKey,
        windowStart: now,
        count: 1,
        updatedAt: now,
      });
    } else if (now - existingLimit.windowStart >= ASK_RATE_LIMIT_WINDOW_MS) {
      await ctx.db.patch(existingLimit._id, {
        windowStart: now,
        count: 1,
        updatedAt: now,
      });
    } else if (existingLimit.count >= ASK_RATE_LIMIT_MAX) {
      const waitSeconds = Math.max(
        1,
        Math.ceil((existingLimit.windowStart + ASK_RATE_LIMIT_WINDOW_MS - now) / 1000),
      );
      throw new Error(`Ask Finder is limited to 3 requests per minute. Try again in ${waitSeconds}s.`);
    } else {
      await ctx.db.patch(existingLimit._id, {
        count: existingLimit.count + 1,
        updatedAt: now,
      });
    }

    const threadId =
      args.threadId ??
      (await askFinderAgent.createThread(ctx, {
        title: "Ask Finder",
        summary: "Read-only Ask Finder chat for the Mac OS 9 Convex demo.",
      })).threadId;

    const { messageId } = await askFinderAgent.saveMessage(ctx, {
      threadId,
      prompt,
      skipEmbeddings: true,
    });

    await ctx.scheduler.runAfter(0, internal.askAi.generateResponseAsync, {
      threadId,
      promptMessageId: messageId,
    });

    return { threadId };
  },
});

export const generateResponseAsync = internalAction({
  args: {
    threadId: v.string(),
    promptMessageId: v.string(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    if (!process.env.OPENAI_API_KEY) {
      await askFinderAgent.saveMessage(ctx, {
        threadId: args.threadId,
        promptMessageId: args.promptMessageId,
        message: {
          role: "assistant",
          content:
            "OPENAI_API_KEY is not set in this Convex deployment yet. Add it to the Convex environment, then try Ask Finder again.",
        },
        skipEmbeddings: true,
      });
      return null;
    }

    const finderContext = await ctx.runQuery(internal.askAi.getFinderContext, {});

    try {
      await askFinderAgent.streamText(
        ctx,
        { threadId: args.threadId },
        {
          promptMessageId: args.promptMessageId,
          system: systemWithContext(finderContext),
        },
        {
          saveStreamDeltas: {
            chunking: "word",
            throttleMs: 120,
          },
        },
      );
    } catch (error) {
      await askFinderAgent.saveMessage(ctx, {
        threadId: args.threadId,
        promptMessageId: args.promptMessageId,
        message: {
          role: "assistant",
          content: getProviderWarning(error),
        },
        skipEmbeddings: true,
      });
    }

    return null;
  },
});

export const listMessages = query({
  args: {
    threadId: v.string(),
    paginationOpts: paginationOptsValidator,
    streamArgs: vStreamArgs,
  },
  handler: async (ctx, args) => {
    const paginated = await listUIMessages(ctx, components.agent, args);
    const streams = await syncStreams(ctx, components.agent, args);
    return { ...paginated, streams };
  },
});
