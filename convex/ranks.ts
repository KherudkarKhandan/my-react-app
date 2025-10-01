import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

const ADMIN_EMAIL = "kherudkarshubham27@gmail.com";

export const list = query({
  handler: async (ctx) => {
    const ranks = await ctx.db.query("ranks").collect();
    return ranks.sort((a, b) => b.price - a.price); // Sort by price descending
  },
});

export const createRank = mutation({
  args: {
    name: v.string(),
    displayName: v.string(),
    color: v.string(),
    price: v.number(),
    emoji: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity || identity.email !== ADMIN_EMAIL) {
      throw new Error("You are not authorized to create ranks.");
    }

    // Check if rank already exists
    const existingRank = await ctx.db
      .query("ranks")
      .withIndex("by_name", (q) => q.eq("name", args.name))
      .first();

    if (existingRank) {
      throw new Error("Rank with this name already exists");
    }

    await ctx.db.insert("ranks", {
      name: args.name,
      displayName: args.displayName,
      color: args.color,
      price: args.price,
      emoji: args.emoji,
    });

    return { success: true };
  },
});

export const deleteRank = mutation({
  args: { rankId: v.id("ranks") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity || identity.email !== ADMIN_EMAIL) {
      throw new Error("You are not authorized to delete ranks.");
    }

    await ctx.db.delete(args.rankId);
    return { success: true };
  },
});

export const buyRank = mutation({
  args: { rankName: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const rank = await ctx.db
      .query("ranks")
      .withIndex("by_name", (q) => q.eq("name", args.rankName))
      .first();

    if (!rank) throw new Error("Rank not found");

    // Get user progress
    let progress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (!progress) {
      throw new Error("User progress not found");
    }

    // Check if user has enough coins
    if ((progress.coins || 0) < rank.price) {
      return { success: false, message: "Not enough coins" };
    }

    // Check if user already has this rank
    if (progress.purchasedRanks?.includes(args.rankName)) {
      return { success: false, message: "Rank already purchased" };
    }

    // Deduct coins and add rank
    const newCoins = (progress.coins || 0) - rank.price;
    const newPurchasedRanks = [...(progress.purchasedRanks || []), args.rankName];

    await ctx.db.patch(progress._id, {
      coins: newCoins,
      purchasedRanks: newPurchasedRanks,
    });

    return { success: true };
  },
});

export const setActiveRank = mutation({
  args: { rankName: v.union(v.string(), v.null()) },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    let progress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (!progress) {
      throw new Error("User progress not found");
    }

    // If setting to null, remove active rank
    if (args.rankName === null) {
      await ctx.db.patch(progress._id, {
        activeRank: undefined,
      });
      return { success: true };
    }

    // Check if user owns this rank
    if (!progress.purchasedRanks?.includes(args.rankName)) {
      throw new Error("Rank not owned");
    }

    await ctx.db.patch(progress._id, {
      activeRank: args.rankName,
    });

    return { success: true };
  },
});

export const giveRankToUser = mutation({
  args: {
    userEmail: v.string(),
    rankName: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity || identity.email !== ADMIN_EMAIL) {
      throw new Error("You are not authorized to give ranks.");
    }

    // Find user by email
    const user = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", args.userEmail))
      .first();

    if (!user) {
      throw new Error("User not found");
    }

    // Check if rank exists
    const rank = await ctx.db
      .query("ranks")
      .withIndex("by_name", (q) => q.eq("name", args.rankName))
      .first();

    if (!rank) {
      throw new Error("Rank not found");
    }

    // Get or create user progress
    let progress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .first();

    if (!progress) {
      const progressId = await ctx.db.insert("userProgress", {
        userId: user._id,
        xp: 0,
        streak: 0,
        badges: [],
        weeklyGoal: {
          chapters: 5,
          completedThisWeek: 0,
          weekStart: new Date().toISOString().split('T')[0],
        },
        coins: 100,
        purchasedItems: [],
        purchasedRanks: [args.rankName],
      });
      progress = await ctx.db.get(progressId);
    } else {
      // Add rank if not already owned
      const purchasedRanks = progress.purchasedRanks || [];
      if (!purchasedRanks.includes(args.rankName)) {
        purchasedRanks.push(args.rankName);
        await ctx.db.patch(progress._id, {
          purchasedRanks,
        });
      }
    }

    return { success: true };
  },
});

export const getUserRanks = query({
  args: { userId: v.optional(v.id("users")) },
  handler: async (ctx, args) => {
    const userId = args.userId || await getAuthUserId(ctx);
    if (!userId) return { purchasedRanks: [], activeRank: null };

    const progress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (!progress) {
      return { purchasedRanks: [], activeRank: null };
    }

    return {
      purchasedRanks: progress.purchasedRanks || [],
      activeRank: progress.activeRank || null,
    };
  },
});

export const getRankInfo = query({
  args: { rankName: v.string() },
  handler: async (ctx, args) => {
    const rank = await ctx.db
      .query("ranks")
      .withIndex("by_name", (q) => q.eq("name", args.rankName))
      .first();

    return rank;
  },
});
