import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  userProfiles: defineTable({
    userId: v.id("users"),
    class: v.union(v.literal("9"), v.literal("10")),
    school: v.optional(v.string()),
    activeAvatar: v.optional(v.string()),
    activeTheme: v.optional(v.string()),
  }).index("by_userId", ["userId"]),

  userProgress: defineTable({
    userId: v.id("users"),
    xp: v.number(),
    streak: v.number(),
    badges: v.array(v.string()),
    weeklyGoal: v.object({
      chapters: v.number(),
      completedThisWeek: v.number(),
      weekStart: v.string(),
    }),
    coins: v.optional(v.number()),
    purchasedItems: v.optional(v.array(v.string())),
    purchasedRanks: v.optional(v.array(v.string())),
    activeRank: v.optional(v.string()),
    lastStudyDate: v.optional(v.string()),
    chapterProgress: v.optional(v.array(v.object({
      chapterId: v.string(),
      completedActions: v.array(v.union(
        v.literal("MINDMAP"),
        v.literal("PDF"),
        v.literal("VIDEO"),
        v.literal("QUIZ")
      )),
      isCompleted: v.boolean(),
    }))),
    pomodoroSessions: v.optional(v.number()),
  }).index("by_userId", ["userId"]),

  ranks: defineTable({
    name: v.string(),
    displayName: v.string(),
    color: v.string(),
    price: v.number(),
    emoji: v.optional(v.string()),
  }).index("by_name", ["name"]),

  shopItems: defineTable({
    itemId: v.string(),
    name: v.string(),
    type: v.union(v.literal("AVATAR"), v.literal("THEME")),
    price: v.number(),
    storageId: v.optional(v.id("_storage")),
    imageUrl: v.optional(v.string()),
  }).index("by_itemId", ["itemId"]),

  tasks: defineTable({
    userId: v.id("users"),
    title: v.string(),
    date: v.string(),
    isCompleted: v.boolean(),
  }).index("by_userId", ["userId"]),

  friendRequests: defineTable({
    from: v.id("users"),
    to: v.id("users"),
    status: v.union(v.literal("pending"), v.literal("accepted"), v.literal("rejected")),
  })
    .index("by_from_and_to", ["from", "to"])
    .index("by_to_and_status", ["to", "status"]),

  friends: defineTable({
    user1: v.id("users"),
    user2: v.id("users"),
  })
    .index("by_user1", ["user1"])
    .index("by_user2", ["user2"])
    .index("by_user1_and_user2", ["user1", "user2"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
