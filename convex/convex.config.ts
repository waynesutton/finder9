import { defineApp } from "convex/server";
import agent from "@convex-dev/agent/convex.config.js";
import presence from "@convex-dev/presence/convex.config.js";
import selfHosting from "@convex-dev/static-hosting/convex.config.js";

const app = defineApp();
app.use(agent);
app.use(presence);
app.use(selfHosting);

export default app;
