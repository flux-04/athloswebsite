import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const submitContact = mutation({
  args: {
    name: v.string(),
    organization: v.string(),
    email: v.string(),
    projectType: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("contacts", {
      ...args,
      submittedAt: Date.now(),
    });
    return { success: true };
  },
});

export const subscribeNewsletter = mutation({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    // Check if email already exists
    const existing = await ctx.db
      .query("newsletter")
      .filter((q) => q.eq(q.field("email"), args.email))
      .first();
    
    if (existing) {
      return { success: false, message: "Email already subscribed" };
    }
    
    await ctx.db.insert("newsletter", {
      email: args.email,
      subscribedAt: Date.now(),
    });
    return { success: true };
  },
});
