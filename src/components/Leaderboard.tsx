import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useState } from 'react';
import { UserProfileModal } from './UserProfileModal';
import { RankDisplay } from './RankDisplay';
import { Id } from '../../convex/_generated/dataModel';

export function Leaderboard() {
  const currentUser = useQuery(api.users.getCurrentUser);
  const leaderboard = useQuery(api.leaderboard.getLeaderboard, 
    currentUser?.class ? { class: currentUser.class } : "skip"
  ) || [];
  const [selectedUserId, setSelectedUserId] = useState<Id<"users"> | null>(null);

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

  const getRankEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getClassEmoji = (classNum: string) => {
    return classNum === '9' ? '📘' : '📗';
  };

  const top10 = leaderboard.slice(0, 10);

  if (!currentUser?.class) {
    return (
      <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-4 sm:p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
        <div className="text-center py-8">
          <div className="text-4xl mb-2">📊</div>
          <p className="text-text-dark/60 dark:text-text-light/60">
            Complete your profile to see the leaderboard!
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-3 sm:p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h3 className="text-lg sm:text-2xl font-bold flex items-center gap-2">
            🏆 Class {currentUser.class} Leaderboard
            <span className="text-lg sm:text-xl">{getClassEmoji(currentUser.class)}</span>
          </h3>
          <div className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60 text-center">
            <div>Top 10 Students</div>
            <div className="text-xs text-primary">Click to view profile</div>
          </div>
        </div>

        <div className="space-y-2 sm:space-y-3">
          {top10.map((user, index) => {
            const rank = index + 1;
            const isCurrentUser = user.userId === currentUser?._id;
            
            return (
              <div
                key={user._id}
                onClick={() => setSelectedUserId(user.userId)}
                className={`flex items-center justify-between p-2 sm:p-4 rounded-2xl transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${
                  isCurrentUser
                    ? 'bg-gradient-to-r from-primary/20 to-secondary/20 ring-2 ring-primary/50 shadow-lg'
                    : rank <= 3
                    ? 'bg-gradient-to-r from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 shadow-md'
                    : 'bg-white/50 dark:bg-bg-dark/50 hover:bg-primary/10 shadow-sm'
                }`}
              >
                <div className="flex items-center space-x-2 sm:space-x-4">
                  <div className="text-sm sm:text-xl font-bold min-w-[30px] sm:min-w-[50px] text-center">
                    {getRankEmoji(rank)}
                  </div>
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    {user.avatarUrl ? (
                      <img 
                        src={user.avatarUrl} 
                        alt="avatar" 
                        className="w-6 h-6 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-white shadow-sm" 
                      />
                    ) : (
                      <div className="text-lg sm:text-2xl">🧑‍🎓</div>
                    )}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <RankDisplay userId={user.userId} className="text-xs" />
                        <span className={`font-semibold text-xs sm:text-base ${
                          isCurrentUser ? 'text-primary' : ''
                        }`}>
                          {user.name}
                          {isCurrentUser && <span className="text-primary ml-1 sm:ml-2 text-xs sm:text-sm">(You)</span>}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60 flex items-center gap-1">
                        {getLevelEmoji(user.level)} {user.level}
                        <span className="hidden sm:inline">• Class {currentUser.class}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary text-xs sm:text-base">{user.xp} XP</div>
                  <div className="text-xs text-text-dark/60 dark:text-text-light/60">
                    Level {Math.floor(user.xp / 100) + 1}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {leaderboard.length === 0 && (
          <div className="text-center py-6 sm:py-8 text-text-dark/60 dark:text-text-light/60">
            <div className="text-3xl sm:text-4xl mb-2">📊</div>
            <p className="text-sm sm:text-base">No students in Class {currentUser.class} leaderboard yet!</p>
            <p className="text-xs sm:text-sm mt-1">Be the first to start learning!</p>
          </div>
        )}

        {leaderboard.length > 0 && leaderboard.length < 10 && (
          <div className="text-center mt-4 text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60">
            Showing {leaderboard.length} of {leaderboard.length} students in Class {currentUser.class}
          </div>
        )}
      </div>

      {selectedUserId && (
        <UserProfileModal
          userId={selectedUserId}
          isOpen={!!selectedUserId}
          onClose={() => setSelectedUserId(null)}
        />
      )}
    </>
  );
}
