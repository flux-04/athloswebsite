import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  contacts: defineTable({
    name: v.string(),
    organization: v.string(),
    email: v.string(),
    projectType: v.string(),
    message: v.string(),
    submittedAt: v.number(),
  }),
  newsletter: defineTable({
    email: v.string(),
    subscribedAt: v.number(),
  }),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
