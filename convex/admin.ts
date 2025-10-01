import { v } from "convex/values";
import { mutation } from "./_generated/server";

const ADMIN_EMAIL = "kherudkarshubham27@gmail.com";

export const addCoinsToUser = mutation({
  args: {
    userEmail: v.string(),
    amount: v.number(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity || identity.email !== ADMIN_EMAIL) {
      throw new Error("You are not authorized to perform this action.");
    }

    if (args.amount <= 0) {
      throw new Error("Amount must be positive.");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", args.userEmail))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    let progress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .first();

    if (!progress) {
      await ctx.db.insert("userProgress", {
        userId: user._id,
        xp: 0,
        streak: 0,
        badges: [],
        weeklyGoal: {
          chapters: 5,
          completedThisWeek: 0,
          weekStart: new Date().toISOString().split('T')[0],
        },
        coins: args.amount,
        purchasedItems: [],
        purchasedRanks: [],
      });
    } else {
      const currentCoins = progress.coins || 0;
      await ctx.db.patch(progress._id, {
        coins: currentCoins + args.amount,
      });
    }

    return { success: true };
  },
});
