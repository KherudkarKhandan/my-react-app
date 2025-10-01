import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const currentUser = useQuery(api.users.getCurrentUser);
  const userProgress = useQuery(api.progress.getUserProgress, {});

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-bg-dark rounded-3xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">👤 Profile</h2>
          <button
            onClick={onClose}
            className="text-2xl hover:bg-primary/10 rounded-full p-2 transition-colors"
          >
            ✕
          </button>
        </div>

        {currentUser && (
          <div className="space-y-6">
            <div className="text-center">
              {currentUser.avatarUrl ? (
                <img 
                  src={currentUser.avatarUrl} 
                  alt="avatar" 
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-4" 
                />
              ) : (
                <div className="text-6xl mb-4">🧑‍🎓</div>
              )}
              <h3 className="text-xl font-bold">{currentUser.name || 'Student'}</h3>
              <p className="text-text-dark/60 dark:text-text-light/60">{currentUser.email}</p>
              {currentUser.class && (
                <p className="text-sm text-primary font-semibold">Class {currentUser.class}</p>
              )}
              {currentUser.school && (
                <p className="text-sm text-text-dark/60 dark:text-text-light/60">{currentUser.school}</p>
              )}
            </div>

            {userProgress && (
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-primary">{userProgress.xp}</div>
                  <div className="text-sm text-text-dark/60 dark:text-text-light/60">Total XP</div>
                </div>
                <div className="bg-secondary/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-secondary">{userProgress.streak}</div>
                  <div className="text-sm text-text-dark/60 dark:text-text-light/60">Day Streak</div>
                </div>
                <div className="bg-accent/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-accent">{userProgress.badges.length}</div>
                  <div className="text-sm text-text-dark/60 dark:text-text-light/60">Badges</div>
                </div>
                <div className="bg-yellow-100 dark:bg-yellow-900/30 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{userProgress.coins || 0}</div>
                  <div className="text-sm text-text-dark/60 dark:text-text-light/60">Coins</div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
