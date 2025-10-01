import { query } from "./_generated/server";
import { v } from "convex/values";

export const getLeaderboard = query({
  args: { class: v.union(v.literal("9"), v.literal("10")) },
  handler: async (ctx, args) => {
    // Get all users with the specified class
    const userProfiles = await ctx.db
      .query("userProfiles")
      .filter((q) => q.eq(q.field("class"), args.class))
      .collect();

    const leaderboardData = [];

    for (const profile of userProfiles) {
      // Get user progress
      const progress = await ctx.db
        .query("userProgress")
        .withIndex("by_userId", (q) => q.eq("userId", profile.userId))
        .first();

      // Get user info
      const user = await ctx.db.get(profile.userId);

      if (progress && user) {
        // Calculate level based on XP
        const getLevel = (xp: number) => {
          if (xp >= 5000) return "Legend";
          if (xp >= 3000) return "Grandmaster";
          if (xp >= 2000) return "Master";
          if (xp >= 1500) return "Expert";
          if (xp >= 1000) return "Scholar";
          if (xp >= 500) return "Apprentice";
          if (xp >= 200) return "Novice";
          return "Beginner";
        };

        // Get avatar URL if available
        let avatarUrl = null;
        if (profile.activeAvatar) {
          const shopItem = await ctx.db
            .query("shopItems")
            .withIndex("by_itemId", (q) => q.eq("itemId", profile.activeAvatar!))
            .first();
          
          if (shopItem?.storageId) {
            avatarUrl = await ctx.storage.getUrl(shopItem.storageId);
          }
        }

        leaderboardData.push({
          _id: progress._id,
          userId: profile.userId,
          name: user.name || user.email?.split('@')[0] || 'Anonymous',
          xp: progress.xp,
          level: getLevel(progress.xp),
          avatarUrl,
          class: profile.class,
        });
      }
    }

    // Sort by XP in descending order
    return leaderboardData.sort((a, b) => b.xp - a.xp);
  },
});
