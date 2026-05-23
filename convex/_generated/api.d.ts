/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as askAi from "../askAi.js";
import type * as crons from "../crons.js";
import type * as http from "../http.js";
import type * as maintenance from "../maintenance.js";
import type * as presence from "../presence.js";
import type * as search from "../search.js";
import type * as staticHosting from "../staticHosting.js";
import type * as stickyNotes from "../stickyNotes.js";
import type * as textEditors from "../textEditors.js";
import type * as todos from "../todos.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  askAi: typeof askAi;
  crons: typeof crons;
  http: typeof http;
  maintenance: typeof maintenance;
  presence: typeof presence;
  search: typeof search;
  staticHosting: typeof staticHosting;
  stickyNotes: typeof stickyNotes;
  textEditors: typeof textEditors;
  todos: typeof todos;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  agent: import("@convex-dev/agent/_generated/component.js").ComponentApi<"agent">;
  presence: import("@convex-dev/presence/_generated/component.js").ComponentApi<"presence">;
  selfHosting: import("@convex-dev/static-hosting/_generated/component.js").ComponentApi<"selfHosting">;
};
