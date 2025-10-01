import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";

export const getUserProgress = query({
  args: { userId: v.optional(v.id("users")) },
  handler: async (ctx, args) => {
    const userId = args.userId || await getAuthUserId(ctx);
    if (!userId) return null;

    let progress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (!progress) {
      return {
        userId,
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
        level: "Beginner",
        chapterProgress: [],
      };
    }

    if (!progress) return null;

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

    return {
      ...progress,
      level: getLevel(progress.xp),
    };
  },
});

export const completeChapter = mutation({
  args: { 
    chapterId: v.string(),
    actionType: v.union(
      v.literal("MINDMAP"),
      v.literal("PDF"),
      v.literal("VIDEO"),
      v.literal("QUIZ")
    )
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    let progress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (!progress) {
      const progressId = await ctx.db.insert("userProgress", {
        userId,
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
      });
      
      progress = await ctx.db.get(progressId);
      if (!progress) throw new Error("Failed to create progress");
    }

    // Initialize chapterProgress if it doesn't exist
    const chapterProgress = progress.chapterProgress || [];
    
    // Find existing chapter progress
    let chapterIndex = chapterProgress.findIndex(cp => cp.chapterId === args.chapterId);
    
    if (chapterIndex === -1) {
      // Create new chapter progress
      chapterProgress.push({
        chapterId: args.chapterId,
        completedActions: [args.actionType],
        isCompleted: false,
      });
      chapterIndex = chapterProgress.length - 1;
    } else {
      // Add action if not already completed
      const chapter = chapterProgress[chapterIndex];
      if (!chapter.completedActions.includes(args.actionType)) {
        chapter.completedActions.push(args.actionType);
      }
    }

    // Check if chapter is now complete (all 4 actions done)
    const chapter = chapterProgress[chapterIndex];
    const allActions: Array<"MINDMAP" | "PDF" | "VIDEO" | "QUIZ"> = ["MINDMAP", "PDF", "VIDEO", "QUIZ"];
    const isChapterComplete = allActions.every(action => chapter.completedActions.includes(action));
    
    if (isChapterComplete && !chapter.isCompleted) {
      chapter.isCompleted = true;
    }

    // Calculate XP gain
    let xpGain = 0;
    if (args.actionType === "QUIZ") xpGain = 30;
    else if (args.actionType === "VIDEO") xpGain = 20;
    else if (args.actionType === "PDF") xpGain = 15;
    else if (args.actionType === "MINDMAP") xpGain = 25;

    // Bonus XP for completing entire chapter
    if (isChapterComplete && !chapter.isCompleted) {
      xpGain += 50;
    }

    // Update progress
    const newXp = progress.xp + xpGain;
    const newBadges = [...progress.badges];

    // Check for new badges
    const completedChapters = chapterProgress.filter(cp => cp.isCompleted).length;
    
    // Badge logic
    if (completedChapters >= 1 && !newBadges.includes('first_chapter')) {
      newBadges.push('first_chapter');
    }
    if (completedChapters >= 10 && !newBadges.includes('scholar')) {
      newBadges.push('scholar');
    }
    if (completedChapters >= 25 && !newBadges.includes('master')) {
      newBadges.push('master');
    }
    if (completedChapters >= 50 && !newBadges.includes('legend')) {
      newBadges.push('legend');
    }
    if (newXp >= 1000 && !newBadges.includes('achiever')) {
      newBadges.push('achiever');
    }

    // Action-specific badges
    const quizCount = chapterProgress.reduce((count, cp) => 
      count + (cp.completedActions.includes('QUIZ') ? 1 : 0), 0);
    const videoCount = chapterProgress.reduce((count, cp) => 
      count + (cp.completedActions.includes('VIDEO') ? 1 : 0), 0);
    const pdfCount = chapterProgress.reduce((count, cp) => 
      count + (cp.completedActions.includes('PDF') ? 1 : 0), 0);
    const mindmapCount = chapterProgress.reduce((count, cp) => 
      count + (cp.completedActions.includes('MINDMAP') ? 1 : 0), 0);

    if (quizCount >= 20 && !newBadges.includes('quiz_master')) {
      newBadges.push('quiz_master');
    }
    if (videoCount >= 15 && !newBadges.includes('video_watcher')) {
      newBadges.push('video_watcher');
    }
    if (pdfCount >= 20 && !newBadges.includes('pdf_reader')) {
      newBadges.push('pdf_reader');
    }
    if (mindmapCount >= 10 && !newBadges.includes('mindmap_creator')) {
      newBadges.push('mindmap_creator');
    }

    // New badges
    if (quizCount >= 100 && !newBadges.includes('analyst')) {
      newBadges.push('analyst');
    }
    if (pdfCount >= 50 && !newBadges.includes('researcher')) {
      newBadges.push('researcher');
    }
    if (mindmapCount >= 25 && !newBadges.includes('creative_thinker')) {
      newBadges.push('creative_thinker');
    }
    if (completedChapters >= 75 && !newBadges.includes('mastermind')) {
      newBadges.push('mastermind');
    }
    if (completedChapters >= 100 && !newBadges.includes('sage')) {
      newBadges.push('sage');
    }

    // Update weekly goal
    const today = new Date().toISOString().split('T')[0];
    const weekStart = progress.weeklyGoal.weekStart;
    const daysDiff = Math.floor((new Date(today).getTime() - new Date(weekStart).getTime()) / (1000 * 60 * 60 * 24));
    
    let weeklyGoal = progress.weeklyGoal;
    if (daysDiff >= 7) {
      // Reset weekly goal
      weeklyGoal = {
        chapters: 5,
        completedThisWeek: isChapterComplete ? 1 : 0,
        weekStart: today,
      };
    } else if (isChapterComplete) {
      weeklyGoal = {
        ...weeklyGoal,
        completedThisWeek: weeklyGoal.completedThisWeek + 1,
      };
    }

    await ctx.db.patch(progress._id, {
      chapterProgress,
      xp: newXp,
      badges: newBadges,
      weeklyGoal,
      lastStudyDate: today,
      coins: (progress.coins || 0) + Math.floor(xpGain / 10), // Earn coins
    });

    return { xpGained: xpGain, newBadges: newBadges.filter(badge => !progress.badges.includes(badge)) };
  },
});

export const updateStreak = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    let progress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (!progress) return;

    const today = new Date().toISOString().split('T')[0];
    const lastStudyDate = progress.lastStudyDate;

    if (!lastStudyDate) {
      // First time studying
      await ctx.db.patch(progress._id, {
        streak: 1,
        lastStudyDate: today,
      });
      return;
    }

    const daysDiff = Math.floor((new Date(today).getTime() - new Date(lastStudyDate).getTime()) / (1000 * 60 * 60 * 24));

    let newStreak = progress.streak;
    const newBadges = [...progress.badges];

    if (daysDiff === 1) {
      // Consecutive day
      newStreak += 1;
    } else if (daysDiff > 1) {
      // Streak broken
      newStreak = 1;
    }
    // If daysDiff === 0, same day, no change to streak

    // Streak badges
    if (newStreak >= 3 && !newBadges.includes('streak_3')) {
      newBadges.push('streak_3');
    }
    if (newStreak >= 7 && !newBadges.includes('streak_7')) {
      newBadges.push('streak_7');
    }
    if (newStreak >= 30 && !newBadges.includes('streak_30')) {
      newBadges.push('streak_30');
    }

    await ctx.db.patch(progress._id, {
      streak: newStreak,
      lastStudyDate: today,
      badges: newBadges,
    });
  },
});

export const completePomodoroSession = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    let progress = await ctx.db
      .query("userProgress")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();

    if (!progress) return;

    const pomodoroSessions = (progress.pomodoroSessions || 0) + 1;
    const newBadges = [...progress.badges];

    // Pomodoro badges
    if (pomodoroSessions >= 3 && !newBadges.includes('focused')) {
      newBadges.push('focused');
    }
    if (pomodoroSessions >= 50 && !newBadges.includes('time_master')) {
      newBadges.push('time_master');
    }

    await ctx.db.patch(progress._id, {
      pomodoroSessions,
      badges: newBadges,
    });
  },
});
