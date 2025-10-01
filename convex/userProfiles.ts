import { v } from "convex/values";
import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getUserProfile = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) return null;
    
    const user = await ctx.db.get(args.userId);
    if (!user) return null;
    
    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .unique();
    
    const userProgress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .unique();
    
    const avatarItem = userProfile?.activeAvatar ? 
      await ctx.db.query("shopItems").withIndex("by_itemId", q => q.eq("itemId", userProfile.activeAvatar!)).unique() : null;
    const avatarUrl = avatarItem?.storageId ? await ctx.storage.getUrl(avatarItem.storageId) : null;
    
    return {
      ...user,
      ...(userProfile ?? {}),
      ...(userProgress ?? {}),
      avatarUrl,
    };
  },
});
