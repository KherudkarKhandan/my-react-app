import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function BadgeDisplay() {
  const userProgress = useQuery(api.progress.getUserProgress, {});

  const getBadgeInfo = (badge: string) => {
    const badgeMap: Record<string, { emoji: string; name: string; description: string }> = {
      'first_chapter': { emoji: '🎯', name: 'First Steps', description: 'Completed your first chapter' },
      'streak_3': { emoji: '🔥', name: 'On Fire', description: '3-day study streak' },
      'streak_7': { emoji: '⚡', name: 'Lightning', description: '7-day study streak' },
      'streak_30': { emoji: '💫', name: 'Stellar', description: '30-day study streak' },
      'early_bird': { emoji: '🌅', name: 'Early Bird', description: 'Study before 8 AM' },
      'night_owl': { emoji: '🦉', name: 'Night Owl', description: 'Study after 10 PM' },
      'speed_demon': { emoji: '💨', name: 'Speed Demon', description: 'Complete chapter in under 30 minutes' },
      'perfectionist': { emoji: '💎', name: 'Perfectionist', description: 'Score 100% on 5 quizzes' },
      'explorer': { emoji: '🗺️', name: 'Explorer', description: 'Complete chapters from 3 different subjects' },
      'scholar': { emoji: '📚', name: 'Scholar', description: 'Complete 10 chapters' },
      'master': { emoji: '👑', name: 'Master', description: 'Complete 25 chapters' },
      'legend': { emoji: '⭐', name: 'Legend', description: 'Complete 50 chapters' },
      'quiz_master': { emoji: '🧠', name: 'Quiz Master', description: 'Complete 20 quizzes' },
      'video_watcher': { emoji: '📺', name: 'Video Enthusiast', description: 'Watch 15 videos' },
      'pdf_reader': { emoji: '📄', name: 'Bookworm', description: 'Read 20 PDFs' },
      'mindmap_creator': { emoji: '🗺️', name: 'Mind Mapper', description: 'Create 10 mindmaps' },
      'social_butterfly': { emoji: '🦋', name: 'Social Butterfly', description: 'Add 5 friends' },
      'helper': { emoji: '🤝', name: 'Helper', description: 'Help 3 friends with studies' },
      'mentor': { emoji: '👨‍🏫', name: 'Mentor', description: 'Guide 5 junior students' },
      'innovator': { emoji: '💡', name: 'Innovator', description: 'Try all study methods' },
      'persistent': { emoji: '🎯', name: 'Persistent', description: 'Study for 7 consecutive days' },
      'focused': { emoji: '🎯', name: 'Focused', description: 'Complete 3 pomodoro sessions' },
      'dedicated': { emoji: '💪', name: 'Dedicated', description: 'Study for 2+ hours daily for a week' },
      'consistent': { emoji: '📈', name: 'Consistent', description: 'Meet weekly goals for 4 weeks' },
      'achiever': { emoji: '🏆', name: 'Achiever', description: 'Reach 1000 XP' },
      'champion': { emoji: '👑', name: 'Champion', description: 'Reach top 3 in leaderboard' },
      'genius': { emoji: '🧠', name: 'Genius', description: 'Score 95%+ on 10 quizzes' },
      'prodigy': { emoji: '⭐', name: 'Prodigy', description: 'Complete syllabus before time' },
      'mastermind': { emoji: '🎭', name: 'Mastermind', description: 'Master all subjects' },
      'virtuoso': { emoji: '🎨', name: 'Virtuoso', description: 'Excel in creative learning' },
      'sage': { emoji: '🧙‍♂️', name: 'Sage', description: 'Achieve ultimate wisdom' },
      // New badges (10 additional)
      'time_master': { emoji: '⏰', name: 'Time Master', description: 'Complete 50 pomodoro sessions' },
      'multitasker': { emoji: '🎪', name: 'Multitasker', description: 'Study 3 subjects in one day' },
      'researcher': { emoji: '🔬', name: 'Researcher', description: 'Read 50 PDFs' },
      'analyst': { emoji: '📊', name: 'Analyst', description: 'Complete 100 quizzes' },
      'creative_thinker': { emoji: '🎨', name: 'Creative Thinker', description: 'Create 25 mindmaps' },
      'problem_solver': { emoji: '🧩', name: 'Problem Solver', description: 'Score 90%+ on 20 quizzes' },
      'team_player': { emoji: '👥', name: 'Team Player', description: 'Study with friends 10 times' },
      'leader': { emoji: '🎖️', name: 'Leader', description: 'Top leaderboard for 7 days' },
      'motivator': { emoji: '📢', name: 'Motivator', description: 'Share progress 20 times' },
      'organizer': { emoji: '📋', name: 'Organizer', description: 'Complete 100 calendar tasks' }
    };
    return badgeMap[badge] || { emoji: '🏅', name: 'Unknown Badge', description: 'Mystery achievement' };
  };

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
      <h3 className="text-lg sm:text-2xl font-bold mb-3 sm:mb-6">🏅 Your Badges</h3>
      
      {userProgress.badges.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-4">
          {userProgress.badges.map((badge, index) => {
            const badgeInfo = getBadgeInfo(badge);
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl sm:rounded-2xl p-2 sm:p-4 text-center hover:scale-110 transition-all duration-300 cursor-pointer"
                title={`${badgeInfo.name}: ${badgeInfo.description}`}
              >
                <div className="text-xl sm:text-3xl mb-1 sm:mb-2">{badgeInfo.emoji}</div>
                <div className="text-xs sm:text-sm font-semibold text-text-dark dark:text-text-light">
                  {badgeInfo.name}
                </div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 sm:px-3 py-1 sm:py-2 bg-black text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10 whitespace-nowrap max-w-[200px] text-center">
                  {badgeInfo.description}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-black"></div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-6 sm:py-12">
          <div className="text-3xl sm:text-6xl mb-3 sm:mb-4">🏅</div>
          <p className="text-text-dark/60 dark:text-text-light/60 text-sm sm:text-base">
            Complete chapters to earn your first badge!
          </p>
        </div>
      )}
      
      <div className="mt-3 sm:mt-6 text-center">
        <div className="text-sm sm:text-base text-text-dark/60 dark:text-text-light/60">
          {userProgress.badges.length} / 40 badges collected
        </div>
        <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
            style={{ width: `${(userProgress.badges.length / 40) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
