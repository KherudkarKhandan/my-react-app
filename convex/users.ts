import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const user = await ctx.db.get(userId);
    if (!user) return null;

    // Get user profile
    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    let avatarUrl = null;
    let themeUrl = null;

    if (profile?.activeAvatar) {
      const avatarItem = await ctx.db
        .query("shopItems")
        .withIndex("by_itemId", (q) => q.eq("itemId", profile.activeAvatar!))
        .first();
      
      if (avatarItem?.storageId) {
        avatarUrl = await ctx.storage.getUrl(avatarItem.storageId);
      }
    }

    if (profile?.activeTheme) {
      const themeItem = await ctx.db
        .query("shopItems")
        .withIndex("by_itemId", (q) => q.eq("itemId", profile.activeTheme!))
        .first();
      
      if (themeItem?.storageId) {
        themeUrl = await ctx.storage.getUrl(themeItem.storageId);
      }
    }

    return {
      ...user,
      class: profile?.class,
      school: profile?.school,
      avatarUrl,
      themeUrl,
    };
  },
});

export const getUserProfile = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    if (!user) return null;

    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_userId", (q) => q.eq("userId", args.userId))
      .first();

    let avatarUrl = null;

    if (profile?.activeAvatar) {
      const avatarItem = await ctx.db
        .query("shopItems")
        .withIndex("by_itemId", (q) => q.eq("itemId", profile.activeAvatar!))
        .first();
      
      if (avatarItem?.storageId) {
        avatarUrl = await ctx.storage.getUrl(avatarItem.storageId);
      }
    }

    return {
      ...user,
      class: profile?.class,
      school: profile?.school,
      avatarUrl,
    };
  },
});

export const getFriendRequests = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const requests = await ctx.db
      .query("friendRequests")
      .withIndex("by_to_and_status", (q) => 
        q.eq("to", userId).eq("status", "pending")
      )
      .collect();

    const requestsWithUserInfo = [];
    for (const request of requests) {
      const fromUser = await ctx.db.get(request.from);
      if (fromUser) {
        requestsWithUserInfo.push({
          ...request,
          fromUser: {
            _id: fromUser._id,
            name: fromUser.name || fromUser.email?.split('@')[0] || 'Anonymous',
            email: fromUser.email,
          },
        });
      }
    }

    return requestsWithUserInfo;
  },
});

export const sendFriendRequest = mutation({
  args: { toUserId: v.id("users") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    // Check if request already exists
    const existingRequest = await ctx.db
      .query("friendRequests")
      .withIndex("by_from_and_to", (q) => 
        q.eq("from", userId).eq("to", args.toUserId)
      )
      .first();

    if (existingRequest) {
      throw new Error("Friend request already sent");
    }

    // Check if they're already friends
    const existingFriendship = await ctx.db
      .query("friends")
      .withIndex("by_user1_and_user2", (q) => 
        q.eq("user1", userId).eq("user2", args.toUserId)
      )
      .first();

    const existingFriendship2 = await ctx.db
      .query("friends")
      .withIndex("by_user1_and_user2", (q) => 
        q.eq("user1", args.toUserId).eq("user2", userId)
      )
      .first();

    if (existingFriendship || existingFriendship2) {
      throw new Error("Already friends");
    }

    await ctx.db.insert("friendRequests", {
      from: userId,
      to: args.toUserId,
      status: "pending",
    });
  },
});

export const respondToFriendRequest = mutation({
  args: { 
    requestId: v.id("friendRequests"), 
    accept: v.boolean() 
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const request = await ctx.db.get(args.requestId);
    if (!request || request.to !== userId) {
      throw new Error("Invalid request");
    }

    if (args.accept) {
      // Create friendship
      await ctx.db.insert("friends", {
        user1: request.from,
        user2: request.to,
      });
      
      // Update request status
      await ctx.db.patch(args.requestId, { status: "accepted" });
    } else {
      // Update request status
      await ctx.db.patch(args.requestId, { status: "rejected" });
    }
  },
});

export const getFriends = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    const friendships1 = await ctx.db
      .query("friends")
      .withIndex("by_user1", (q) => q.eq("user1", userId))
      .collect();

    const friendships2 = await ctx.db
      .query("friends")
      .withIndex("by_user2", (q) => q.eq("user2", userId))
      .collect();

    const friendIds = [
      ...friendships1.map(f => f.user2),
      ...friendships2.map(f => f.user1),
    ];

    const friends = [];
    for (const friendId of friendIds) {
      const friend = await ctx.db.get(friendId);
      if (friend) {
        friends.push({
          _id: friend._id,
          name: friend.name || friend.email?.split('@')[0] || 'Anonymous',
          email: friend.email,
        });
      }
    }

    return friends;
  },
});

export const completeUserProfile = mutation({
  args: { 
    class: v.union(v.literal("9"), v.literal("10")),
    school: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const existingProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (existingProfile) {
      await ctx.db.patch(existingProfile._id, {
        class: args.class,
        school: args.school,
      });
    } else {
      await ctx.db.insert("userProfiles", {
        userId,
        class: args.class,
        school: args.school,
      });
    }
  },
});

export const searchUsers = query({
  args: { query: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    if (args.query.length < 2) return [];

    // Get all users and filter by name or email
    const allUsers = await ctx.db.query("users").collect();
    
    const filteredUsers = allUsers
      .filter(user => 
        user._id !== userId && // Exclude current user
        (
          user.name?.toLowerCase().includes(args.query.toLowerCase()) ||
          user.email?.toLowerCase().includes(args.query.toLowerCase())
        )
      )
      .slice(0, 10); // Limit to 10 results

    return filteredUsers.map(user => ({
      _id: user._id,
      name: user.name || user.email?.split('@')[0] || 'Anonymous',
      email: user.email,
    }));
  },
});
