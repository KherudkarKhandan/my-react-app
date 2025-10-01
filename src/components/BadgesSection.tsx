import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useState } from 'react';

interface BadgeInfo {
  emoji: string;
  name: string;
  description: string;
  criteria: string;
  category: 'progress' | 'streak' | 'activity' | 'social' | 'achievement' | 'special';
}

export function BadgesSection() {
  const userProgress = useQuery(api.progress.getUserProgress, {});
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'progress' | 'streak' | 'activity' | 'social' | 'achievement' | 'special'>('all');

  const getAllBadges = (): Record<string, BadgeInfo> => {
    return {
      // Progress Badges
      'first_chapter': { 
        emoji: '🎯', 
        name: 'First Steps', 
        description: 'Completed your first chapter',
        criteria: 'Complete 1 chapter',
        category: 'progress'
      },
      'scholar': { 
        emoji: '📚', 
        name: 'Scholar', 
        description: 'Complete 10 chapters',
        criteria: 'Complete 10 chapters',
        category: 'progress'
      },
      'master': { 
        emoji: '👑', 
        name: 'Master', 
        description: 'Complete 25 chapters',
        criteria: 'Complete 25 chapters',
        category: 'progress'
      },
      'legend': { 
        emoji: '⭐', 
        name: 'Legend', 
        description: 'Complete 50 chapters',
        criteria: 'Complete 50 chapters',
        category: 'progress'
      },
      'mastermind': { 
        emoji: '🎭', 
        name: 'Mastermind', 
        description: 'Complete 75 chapters',
        criteria: 'Complete 75 chapters',
        category: 'progress'
      },
      'sage': { 
        emoji: '🧙‍♂️', 
        name: 'Sage', 
        description: 'Complete 100 chapters',
        criteria: 'Complete 100 chapters',
        category: 'progress'
      },

      // Streak Badges
      'streak_3': { 
        emoji: '🔥', 
        name: 'On Fire', 
        description: '3-day study streak',
        criteria: 'Study for 3 consecutive days',
        category: 'streak'
      },
      'streak_7': { 
        emoji: '⚡', 
        name: 'Lightning', 
        description: '7-day study streak',
        criteria: 'Study for 7 consecutive days',
        category: 'streak'
      },
      'streak_30': { 
        emoji: '💫', 
        name: 'Stellar', 
        description: '30-day study streak',
        criteria: 'Study for 30 consecutive days',
        category: 'streak'
      },
      'persistent': { 
        emoji: '🎯', 
        name: 'Persistent', 
        description: 'Study for 7 consecutive days',
        criteria: 'Maintain consistency for a week',
        category: 'streak'
      },

      // Activity Badges
      'quiz_master': { 
        emoji: '🧠', 
        name: 'Quiz Master', 
        description: 'Complete 20 quizzes',
        criteria: 'Complete 20 quiz activities',
        category: 'activity'
      },
      'video_watcher': { 
        emoji: '📺', 
        name: 'Video Enthusiast', 
        description: 'Watch 15 videos',
        criteria: 'Watch 15 educational videos',
        category: 'activity'
      },
      'pdf_reader': { 
        emoji: '📄', 
        name: 'Bookworm', 
        description: 'Read 20 PDFs',
        criteria: 'Read 20 PDF materials',
        category: 'activity'
      },
      'mindmap_creator': { 
        emoji: '🗺️', 
        name: 'Mind Mapper', 
        description: 'Create 10 mindmaps',
        criteria: 'Create 10 mindmap activities',
        category: 'activity'
      },
      'researcher': { 
        emoji: '🔬', 
        name: 'Researcher', 
        description: 'Read 50 PDFs',
        criteria: 'Read 50 PDF materials',
        category: 'activity'
      },
      'analyst': { 
        emoji: '📊', 
        name: 'Analyst', 
        description: 'Complete 100 quizzes',
        criteria: 'Complete 100 quiz activities',
        category: 'activity'
      },
      'creative_thinker': { 
        emoji: '🎨', 
        name: 'Creative Thinker', 
        description: 'Create 25 mindmaps',
        criteria: 'Create 25 mindmap activities',
        category: 'activity'
      },
      'focused': { 
        emoji: '🎯', 
        name: 'Focused', 
        description: 'Complete 3 pomodoro sessions',
        criteria: 'Complete 3 pomodoro sessions',
        category: 'activity'
      },
      'time_master': { 
        emoji: '⏰', 
        name: 'Time Master', 
        description: 'Complete 50 pomodoro sessions',
        criteria: 'Complete 50 pomodoro sessions',
        category: 'activity'
      },
      'organizer': { 
        emoji: '📋', 
        name: 'Organizer', 
        description: 'Complete 100 calendar tasks',
        criteria: 'Complete 100 tasks in calendar',
        category: 'activity'
      },

      // Social Badges
      'social_butterfly': { 
        emoji: '🦋', 
        name: 'Social Butterfly', 
        description: 'Add 5 friends',
        criteria: 'Add 5 friends to your network',
        category: 'social'
      },
      'helper': { 
        emoji: '🤝', 
        name: 'Helper', 
        description: 'Help 3 friends with studies',
        criteria: 'Assist 3 friends in their learning',
        category: 'social'
      },
      'mentor': { 
        emoji: '👨‍🏫', 
        name: 'Mentor', 
        description: 'Guide 5 junior students',
        criteria: 'Mentor 5 junior students',
        category: 'social'
      },
      'team_player': { 
        emoji: '👥', 
        name: 'Team Player', 
        description: 'Study with friends 10 times',
        criteria: 'Participate in 10 group study sessions',
        category: 'social'
      },
      'motivator': { 
        emoji: '📢', 
        name: 'Motivator', 
        description: 'Share progress 20 times',
        criteria: 'Share your progress 20 times',
        category: 'social'
      },

      // Achievement Badges
      'achiever': { 
        emoji: '🏆', 
        name: 'Achiever', 
        description: 'Reach 1000 XP',
        criteria: 'Accumulate 1000 experience points',
        category: 'achievement'
      },
      'champion': { 
        emoji: '👑', 
        name: 'Champion', 
        description: 'Reach top 3 in leaderboard',
        criteria: 'Rank in top 3 of class leaderboard',
        category: 'achievement'
      },
      'leader': { 
        emoji: '🎖️', 
        name: 'Leader', 
        description: 'Top leaderboard for 7 days',
        criteria: 'Maintain #1 rank for 7 days',
        category: 'achievement'
      },
      'consistent': { 
        emoji: '📈', 
        name: 'Consistent', 
        description: 'Meet weekly goals for 4 weeks',
        criteria: 'Complete weekly goals for 4 weeks',
        category: 'achievement'
      },

      // Special Badges
      'early_bird': { 
        emoji: '🌅', 
        name: 'Early Bird', 
        description: 'Study before 8 AM',
        criteria: 'Study before 8:00 AM',
        category: 'special'
      },
      'night_owl': { 
        emoji: '🦉', 
        name: 'Night Owl', 
        description: 'Study after 10 PM',
        criteria: 'Study after 10:00 PM',
        category: 'special'
      },
      'speed_demon': { 
        emoji: '💨', 
        name: 'Speed Demon', 
        description: 'Complete chapter in under 30 minutes',
        criteria: 'Complete a chapter in under 30 minutes',
        category: 'special'
      },
      'perfectionist': { 
        emoji: '💎', 
        name: 'Perfectionist', 
        description: 'Score 100% on 5 quizzes',
        criteria: 'Score perfect on 5 quizzes',
        category: 'special'
      },
      'explorer': { 
        emoji: '🗺️', 
        name: 'Explorer', 
        description: 'Complete chapters from 3 different subjects',
        criteria: 'Study 3 different subjects',
        category: 'special'
      },
      'innovator': { 
        emoji: '💡', 
        name: 'Innovator', 
        description: 'Try all study methods',
        criteria: 'Use all 4 study methods (PDF, Video, Quiz, Mindmap)',
        category: 'special'
      },
      'dedicated': { 
        emoji: '💪', 
        name: 'Dedicated', 
        description: 'Study for 2+ hours daily for a week',
        criteria: 'Study 2+ hours daily for 7 days',
        category: 'special'
      },
      'genius': { 
        emoji: '🧠', 
        name: 'Genius', 
        description: 'Score 95%+ on 10 quizzes',
        criteria: 'Score 95%+ on 10 quizzes',
        category: 'special'
      },
      'prodigy': { 
        emoji: '⭐', 
        name: 'Prodigy', 
        description: 'Complete syllabus before time',
        criteria: 'Complete entire syllabus early',
        category: 'special'
      },
      'virtuoso': { 
        emoji: '🎨', 
        name: 'Virtuoso', 
        description: 'Excel in creative learning',
        criteria: 'Master creative learning techniques',
        category: 'special'
      },
      'multitasker': { 
        emoji: '🎪', 
        name: 'Multitasker', 
        description: 'Study 3 subjects in one day',
        criteria: 'Study 3 different subjects in one day',
        category: 'special'
      },
      'problem_solver': { 
        emoji: '🧩', 
        name: 'Problem Solver', 
        description: 'Score 90%+ on 20 quizzes',
        criteria: 'Score 90%+ on 20 quizzes',
        category: 'special'
      }
    };
  };

  const getProgressForBadge = (badgeKey: string): { current: number; target: number; percentage: number } => {
    if (!userProgress) return { current: 0, target: 1, percentage: 0 };

    const chapterProgress = userProgress.chapterProgress || [];
    const completedChapters = chapterProgress.filter(cp => cp.isCompleted).length;
    const quizCount = chapterProgress.reduce((count, cp) => count + (cp.completedActions.includes('QUIZ') ? 1 : 0), 0);
    const videoCount = chapterProgress.reduce((count, cp) => count + (cp.completedActions.includes('VIDEO') ? 1 : 0), 0);
    const pdfCount = chapterProgress.reduce((count, cp) => count + (cp.completedActions.includes('PDF') ? 1 : 0), 0);
    const mindmapCount = chapterProgress.reduce((count, cp) => count + (cp.completedActions.includes('MINDMAP') ? 1 : 0), 0);
    const pomodoroSessions = (userProgress as any).pomodoroSessions || 0;

    const progressMap: Record<string, { current: number; target: number }> = {
      'first_chapter': { current: completedChapters, target: 1 },
      'scholar': { current: completedChapters, target: 10 },
      'master': { current: completedChapters, target: 25 },
      'legend': { current: completedChapters, target: 50 },
      'mastermind': { current: completedChapters, target: 75 },
      'sage': { current: completedChapters, target: 100 },
      'streak_3': { current: userProgress.streak, target: 3 },
      'streak_7': { current: userProgress.streak, target: 7 },
      'streak_30': { current: userProgress.streak, target: 30 },
      'quiz_master': { current: quizCount, target: 20 },
      'video_watcher': { current: videoCount, target: 15 },
      'pdf_reader': { current: pdfCount, target: 20 },
      'mindmap_creator': { current: mindmapCount, target: 10 },
      'researcher': { current: pdfCount, target: 50 },
      'analyst': { current: quizCount, target: 100 },
      'creative_thinker': { current: mindmapCount, target: 25 },
      'focused': { current: pomodoroSessions, target: 3 },
      'time_master': { current: pomodoroSessions, target: 50 },
      'achiever': { current: userProgress.xp, target: 1000 },
    };

    const progress = progressMap[badgeKey] || { current: 0, target: 1 };
    const percentage = Math.min((progress.current / progress.target) * 100, 100);
    
    return { ...progress, percentage };
  };

  const allBadges = getAllBadges();
  const userBadges = userProgress?.badges || [];

  const categories = [
    { key: 'all', name: 'All Badges', emoji: '🏅' },
    { key: 'progress', name: 'Progress', emoji: '📈' },
    { key: 'streak', name: 'Streaks', emoji: '🔥' },
    { key: 'activity', name: 'Activities', emoji: '🎯' },
    { key: 'social', name: 'Social', emoji: '👥' },
    { key: 'achievement', name: 'Achievements', emoji: '🏆' },
    { key: 'special', name: 'Special', emoji: '⭐' }
  ] as const;

  const filteredBadges = Object.entries(allBadges).filter(([_, badge]) => 
    selectedCategory === 'all' || badge.category === selectedCategory
  );

  const earnedCount = userBadges.length;
  const totalCount = Object.keys(allBadges).length;

  if (!userProgress) {
    return (
      <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-3 sm:p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
        <div className="flex justify-center items-center h-24 sm:h-32">
          <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-3 sm:p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3">
        <div>
          <h3 className="text-lg sm:text-2xl font-bold">🏅 Badge Collection</h3>
          <p className="text-sm text-text-dark/60 dark:text-text-light/60">
            {earnedCount} of {totalCount} badges earned ({Math.round((earnedCount / totalCount) * 100)}%)
          </p>
        </div>
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full h-3 w-full sm:w-32 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-500"
            style={{ width: `${(earnedCount / totalCount) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setSelectedCategory(category.key)}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              selectedCategory === category.key
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                : 'bg-primary/10 hover:bg-primary/20 text-text-dark dark:text-text-light'
            }`}
          >
            <span className="mr-1">{category.emoji}</span>
            {category.name}
          </button>
        ))}
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filteredBadges.map(([badgeKey, badge]) => {
          const isEarned = userBadges.includes(badgeKey);
          const progress = getProgressForBadge(badgeKey);
          
          return (
            <div
              key={badgeKey}
              className={`relative p-3 sm:p-4 rounded-2xl border-2 transition-all duration-300 ${
                isEarned
                  ? 'bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/30 shadow-lg'
                  : 'bg-white/50 dark:bg-bg-dark/50 border-gray-200 dark:border-gray-700 hover:border-primary/30'
              }`}
            >
              {/* Badge Icon */}
              <div className="flex items-start justify-between mb-2">
                <div className={`text-2xl sm:text-3xl ${isEarned ? '' : 'grayscale opacity-50'}`}>
                  {badge.emoji}
                </div>
                {isEarned && (
                  <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                    ✓ Earned
                  </div>
                )}
              </div>

              {/* Badge Info */}
              <div className="mb-3">
                <h4 className={`font-bold text-sm sm:text-base mb-1 ${isEarned ? 'text-primary' : 'text-text-dark/70 dark:text-text-light/70'}`}>
                  {badge.name}
                </h4>
                <p className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60 mb-2">
                  {badge.description}
                </p>
                <p className="text-xs text-text-dark/50 dark:text-text-light/50 font-medium">
                  📋 {badge.criteria}
                </p>
              </div>

              {/* Progress Bar (for non-earned badges with trackable progress) */}
              {!isEarned && progress.target > 1 && (
                <div className="mt-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-medium text-text-dark/60 dark:text-text-light/60">
                      Progress
                    </span>
                    <span className="text-xs font-bold text-primary">
                      {progress.current}/{progress.target}
                    </span>
                  </div>
                  <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${progress.percentage}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Category Tag */}
              <div className="absolute top-2 right-2">
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  badge.category === 'progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200' :
                  badge.category === 'streak' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200' :
                  badge.category === 'activity' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200' :
                  badge.category === 'social' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-200' :
                  badge.category === 'achievement' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-200' :
                  'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-200'
                }`}>
                  {badge.category}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {filteredBadges.length === 0 && (
        <div className="text-center py-8 text-text-dark/60 dark:text-text-light/60">
          <div className="text-4xl mb-2">🏅</div>
          <p>No badges in this category yet!</p>
        </div>
      )}
    </div>
  );
}
