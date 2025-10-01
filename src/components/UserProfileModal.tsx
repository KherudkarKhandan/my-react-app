import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { RankDisplay } from './RankDisplay';
import { Id } from '../../convex/_generated/dataModel';

interface UserProfileModalProps {
  userId: Id<"users">;
  isOpen: boolean;
  onClose: () => void;
}

export function UserProfileModal({ userId, isOpen, onClose }: UserProfileModalProps) {
  const userProfile = useQuery(api.userProfiles.getUserProfile, { userId });
  const userProgress = useQuery(api.progress.getUserProgress, { userId });

  if (!isOpen) return null;

  const getLevelEmoji = (level: string) => {
    const levelMap: Record<string, string> = {
      'Beginner': '🌱',
      'Novice': '🌿',
      'Apprentice': '🌳',
      'Scholar': '📚',
      'Expert': '🎓',
      'Master': '👑',
      'Grandmaster': '🏆',
      'Legend': '⭐'
    };
    return levelMap[level] || '🌱';
  };

  const getBadgeInfo = (badge: string) => {
    const badgeMap: Record<string, { emoji: string; name: string }> = {
      'first_chapter': { emoji: '🎯', name: 'First Steps' },
      'streak_3': { emoji: '🔥', name: 'On Fire' },
      'streak_7': { emoji: '⚡', name: 'Lightning' },
      'streak_30': { emoji: '💫', name: 'Stellar' },
      'early_bird': { emoji: '🌅', name: 'Early Bird' },
      'night_owl': { emoji: '🦉', name: 'Night Owl' },
      'speed_demon': { emoji: '💨', name: 'Speed Demon' },
      'perfectionist': { emoji: '💎', name: 'Perfectionist' },
      'explorer': { emoji: '🗺️', name: 'Explorer' },
      'scholar': { emoji: '📚', name: 'Scholar' },
      'master': { emoji: '👑', name: 'Master' },
      'legend': { emoji: '⭐', name: 'Legend' },
      'quiz_master': { emoji: '🧠', name: 'Quiz Master' },
      'video_watcher': { emoji: '📺', name: 'Video Enthusiast' },
      'pdf_reader': { emoji: '📄', name: 'Bookworm' },
      'mindmap_creator': { emoji: '🗺️', name: 'Mind Mapper' },
      'social_butterfly': { emoji: '🦋', name: 'Social Butterfly' },
      'helper': { emoji: '🤝', name: 'Helper' },
      'mentor': { emoji: '👨‍🏫', name: 'Mentor' },
      'innovator': { emoji: '💡', name: 'Innovator' },
      'persistent': { emoji: '🎯', name: 'Persistent' },
      'focused': { emoji: '🎯', name: 'Focused' },
      'dedicated': { emoji: '💪', name: 'Dedicated' },
      'consistent': { emoji: '📈', name: 'Consistent' },
      'achiever': { emoji: '🏆', name: 'Achiever' },
      'champion': { emoji: '👑', name: 'Champion' },
      'genius': { emoji: '🧠', name: 'Genius' },
      'prodigy': { emoji: '⭐', name: 'Prodigy' },
      'mastermind': { emoji: '🎭', name: 'Mastermind' },
      'virtuoso': { emoji: '🎨', name: 'Virtuoso' },
      'sage': { emoji: '🧙‍♂️', name: 'Sage' },
      'time_master': { emoji: '⏰', name: 'Time Master' },
      'multitasker': { emoji: '🎪', name: 'Multitasker' },
      'researcher': { emoji: '🔬', name: 'Researcher' },
      'analyst': { emoji: '📊', name: 'Analyst' },
      'creative_thinker': { emoji: '🎨', name: 'Creative Thinker' },
      'problem_solver': { emoji: '🧩', name: 'Problem Solver' },
      'team_player': { emoji: '👥', name: 'Team Player' },
      'leader': { emoji: '🎖️', name: 'Leader' },
      'motivator': { emoji: '📢', name: 'Motivator' },
      'organizer': { emoji: '📋', name: 'Organizer' }
    };
    return badgeMap[badge] || { emoji: '🏅', name: 'Unknown Badge' };
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-bg-dark rounded-3xl p-4 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-2xl font-bold">👤 Student Profile</h2>
          <button
            onClick={onClose}
            className="text-xl sm:text-2xl hover:bg-primary/10 rounded-full p-1 sm:p-2 transition-colors"
          >
            ✕
          </button>
        </div>

        {userProfile && userProgress ? (
          <div className="space-y-4 sm:space-y-6">
            <div className="text-center">
              {userProfile.avatarUrl ? (
                <img 
                  src={userProfile.avatarUrl} 
                  alt="avatar" 
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover mx-auto mb-3 sm:mb-4 border-4 border-primary/20 shadow-lg" 
                />
              ) : (
                <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">🧑‍🎓</div>
              )}
              
              <div className="flex items-center justify-center gap-2 mb-2">
                <RankDisplay userId={userId} />
              </div>
              
              <h3 className="text-lg sm:text-xl font-bold">{userProfile.name || 'Student'}</h3>
              <p className="text-sm text-text-dark/60 dark:text-text-light/60">{userProfile.email}</p>
              {userProfile.class && (
                <p className="text-sm text-primary font-semibold">Class {userProfile.class}</p>
              )}
              {userProfile.school && (
                <p className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60">{userProfile.school}</p>
              )}
              <div className="flex items-center justify-center gap-2 mt-2">
                <span className="text-lg sm:text-xl">{getLevelEmoji(userProgress.level)}</span>
                <span className="text-sm sm:text-base font-semibold text-primary">{userProgress.level}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-primary/10 rounded-2xl p-3 sm:p-4 text-center">
                <div className="text-lg sm:text-2xl font-bold text-primary">{userProgress.xp}</div>
                <div className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60">Total XP</div>
              </div>
              <div className="bg-secondary/10 rounded-2xl p-3 sm:p-4 text-center">
                <div className="text-lg sm:text-2xl font-bold text-secondary">{userProgress.streak}</div>
                <div className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60">Day Streak</div>
              </div>
              <div className="bg-accent/10 rounded-2xl p-3 sm:p-4 text-center">
                <div className="text-lg sm:text-2xl font-bold text-accent">{userProgress.badges.length}</div>
                <div className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60">Badges</div>
              </div>
              <div className="bg-yellow-100 dark:bg-yellow-900/30 rounded-2xl p-3 sm:p-4 text-center">
                <div className="text-lg sm:text-2xl font-bold text-yellow-600 dark:text-yellow-400">{userProgress.coins || 0}</div>
                <div className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60">Coins</div>
              </div>
            </div>

            {userProgress.badges.length > 0 && (
              <div>
                <h4 className="text-sm sm:text-base font-semibold mb-3">🏅 Recent Badges</h4>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 sm:gap-3">
                  {userProgress.badges.slice(-12).map((badge, index) => {
                    const badgeInfo = getBadgeInfo(badge);
                    return (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl p-2 sm:p-3 text-center"
                        title={badgeInfo.name}
                      >
                        <div className="text-lg sm:text-2xl">{badgeInfo.emoji}</div>
                        <div className="text-xs font-medium text-text-dark dark:text-text-light truncate">
                          {badgeInfo.name}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-3 sm:p-4">
              <div className="text-center">
                <div className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60 mb-1">Level Progress</div>
                <div className="text-sm sm:text-base font-semibold">Level {Math.floor(userProgress.xp / 100) + 1}</div>
                <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                  <div 
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(userProgress.xp % 100)}%` }}
                  ></div>
                </div>
                <div className="text-xs text-text-dark/60 dark:text-text-light/60 mt-1">
                  {userProgress.xp % 100}/100 XP to next level
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        )}
      </div>
    </div>
  );
}
