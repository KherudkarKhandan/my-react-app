import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function GamificationStats() {
  const progress = useQuery(api.progress.getUserProgress, {});

  if (!progress) {
    return (
      <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-3 sm:p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
        <div className="flex justify-center items-center h-24 sm:h-32">
          <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  const { xp, level, weeklyGoal, coins } = progress;
  const levelProgress = (xp % 100);

  return (
    <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-3 sm:p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
      <h3 className="text-lg sm:text-2xl font-bold mb-3 sm:mb-6">📊 Your Progress</h3>
      
      <div className="space-y-3 sm:space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-sm sm:text-base">Level: {level}</span>
            <span className="text-primary font-bold text-sm sm:text-base">{xp} XP</span>
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2 sm:h-3">
            <div 
              className="bg-gradient-to-r from-primary to-secondary h-2 sm:h-3 rounded-full transition-all duration-500"
              style={{ width: `${levelProgress}%` }}
            ></div>
          </div>
          <div className="text-xs text-text-dark/60 dark:text-text-light/60 mt-1">
            {levelProgress}/100 XP to next level
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-sm sm:text-base">Weekly Goal</span>
            <span className="text-secondary font-bold text-sm sm:text-base">
              {weeklyGoal.completedThisWeek}/{weeklyGoal.chapters}
            </span>
          </div>
          <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2 sm:h-3">
            <div 
              className="bg-gradient-to-r from-secondary to-accent h-2 sm:h-3 rounded-full transition-all duration-500"
              style={{ 
                width: `${Math.min((weeklyGoal.completedThisWeek / weeklyGoal.chapters) * 100, 100)}%` 
              }}
            ></div>
          </div>
        </div>

        {coins !== undefined && (
          <div className="flex justify-between items-center p-2 sm:p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
            <span className="font-semibold text-sm sm:text-base">💰 Coins</span>
            <span className="text-yellow-600 dark:text-yellow-400 font-bold text-sm sm:text-base">{coins}</span>
          </div>
        )}
      </div>
    </div>
  );
}
