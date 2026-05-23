import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval("wipe demo desktop every hour", { hours: 1 }, internal.maintenance.wipeAll);

export default crons;
