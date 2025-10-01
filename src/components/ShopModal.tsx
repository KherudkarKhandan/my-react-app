import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { toast } from 'sonner';

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShopModal({ isOpen, onClose }: ShopModalProps) {
  const [activeTab, setActiveTab] = useState<'avatars' | 'themes' | 'ranks'>('avatars');
  const shopItems = useQuery(api.shop.list);
  const ranks = useQuery(api.ranks.list);
  const progress = useQuery(api.progress.getUserProgress, {});
  const userProfile = useQuery(api.users.getCurrentUser);
  const userRanks = useQuery(api.ranks.getUserRanks, {});
  
  const buyRank = useMutation(api.ranks.buyRank);
  const setActiveRank = useMutation(api.ranks.setActiveRank);

  if (!isOpen) return null;

  const avatars = shopItems?.filter(item => item.type === 'AVATAR') || [];
  const themes = shopItems?.filter(item => item.type === 'THEME') || [];

  const handleBuyRank = async (rankName: string) => {
    try {
      const result = await buyRank({ rankName });
      if (result.success) {
        toast.success('Rank purchased successfully! 🎉');
      } else {
        toast.error(result.message || 'Failed to purchase rank');
      }
    } catch (error) {
      toast.error('Failed to purchase rank');
    }
  };

  const handleSetActiveRank = async (rankName: string | null) => {
    try {
      await setActiveRank({ rankName });
      toast.success(rankName ? 'Rank activated!' : 'Rank removed');
    } catch (error) {
      toast.error('Failed to set active rank');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-bg-dark rounded-3xl p-4 sm:p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold">🛒 Shop</h2>
          <button
            onClick={onClose}
            className="text-xl sm:text-2xl hover:bg-primary/10 rounded-full p-2 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('avatars')}
              className={`px-3 sm:px-4 py-2 rounded-2xl font-semibold transition-all text-sm sm:text-base ${
                activeTab === 'avatars'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white'
                  : 'bg-primary/10 hover:bg-primary/20'
              }`}
            >
              🧑‍🎓 Avatars
            </button>
            <button
              onClick={() => setActiveTab('themes')}
              className={`px-3 sm:px-4 py-2 rounded-2xl font-semibold transition-all text-sm sm:text-base ${
                activeTab === 'themes'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white'
                  : 'bg-primary/10 hover:bg-primary/20'
              }`}
            >
              🎨 Themes
            </button>
            <button
              onClick={() => setActiveTab('ranks')}
              className={`px-3 sm:px-4 py-2 rounded-2xl font-semibold transition-all text-sm sm:text-base ${
                activeTab === 'ranks'
                  ? 'bg-gradient-to-r from-primary to-secondary text-white'
                  : 'bg-primary/10 hover:bg-primary/20'
              }`}
            >
              👑 Ranks
            </button>
          </div>
          <div className="flex items-center space-x-2 bg-yellow-100 dark:bg-yellow-900/30 px-3 sm:px-4 py-2 rounded-2xl">
            <span className="text-xl sm:text-2xl">🪙</span>
            <span className="font-bold text-yellow-600 dark:text-yellow-400 text-sm sm:text-base">
              {progress?.coins || 0}
            </span>
          </div>
        </div>

        {/* Avatars Tab */}
        {activeTab === 'avatars' && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {avatars.map((item) => (
              <div key={item._id} className="bg-white/50 dark:bg-bg-dark/50 rounded-2xl p-3 sm:p-4 text-center">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} className="w-12 h-12 sm:w-16 sm:h-16 rounded-full mx-auto mb-2 object-cover" />
                ) : (
                  <div className="text-3xl sm:text-4xl mb-2">🧑‍🎓</div>
                )}
                <div className="font-semibold text-xs sm:text-sm">{item.name}</div>
                <div className="text-primary font-bold text-xs sm:text-sm">🪙 {item.price}</div>
                <button className="mt-2 bg-primary text-white px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm hover:bg-primary-hover transition-colors">
                  Buy
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Themes Tab */}
        {activeTab === 'themes' && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {themes.map((item) => (
              <div key={item._id} className="bg-white/50 dark:bg-bg-dark/50 rounded-2xl p-3 sm:p-4 text-center">
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.name} className="w-full h-16 sm:h-20 rounded-lg mx-auto mb-2 object-cover" />
                ) : (
                  <div className="text-3xl sm:text-4xl mb-2">🎨</div>
                )}
                <div className="font-semibold text-xs sm:text-sm">{item.name}</div>
                <div className="text-primary font-bold text-xs sm:text-sm">🪙 {item.price}</div>
                <button className="mt-2 bg-primary text-white px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm hover:bg-primary-hover transition-colors">
                  Buy
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Ranks Tab */}
        {activeTab === 'ranks' && (
          <div className="space-y-4">
            {/* Active Rank Section */}
            {userRanks?.activeRank && (
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-4 mb-6">
                <h3 className="text-lg font-bold mb-3">👑 Current Active Rank</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {ranks?.find(r => r.name === userRanks.activeRank) && (
                      <>
                        <span className="text-2xl">
                          {ranks.find(r => r.name === userRanks.activeRank)?.emoji || '👑'}
                        </span>
                        <div>
                          <div className="font-bold" style={{ color: ranks.find(r => r.name === userRanks.activeRank)?.color }}>
                            {ranks.find(r => r.name === userRanks.activeRank)?.displayName}
                          </div>
                          <div className="text-sm text-text-dark/60 dark:text-text-light/60">Active Rank</div>
                        </div>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => handleSetActiveRank(null)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}

            {/* Available Ranks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {ranks?.map((rank) => {
                const isOwned = userRanks?.purchasedRanks?.includes(rank.name);
                const isActive = userRanks?.activeRank === rank.name;
                const canAfford = (progress?.coins || 0) >= rank.price;

                return (
                  <div 
                    key={rank._id} 
                    className={`rounded-2xl p-4 border-2 transition-all ${
                      isActive 
                        ? 'bg-gradient-to-br from-primary/20 to-secondary/20 border-primary shadow-lg'
                        : isOwned
                        ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700'
                        : 'bg-white/50 dark:bg-bg-dark/50 border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-3xl sm:text-4xl mb-2">{rank.emoji || '👑'}</div>
                      <div 
                        className="font-bold text-lg mb-1"
                        style={{ color: rank.color }}
                      >
                        {rank.displayName}
                      </div>
                      <div className="text-primary font-bold text-sm mb-3">🪙 {rank.price}</div>
                      
                      {isActive ? (
                        <div className="bg-primary text-white px-3 py-2 rounded-lg text-sm font-semibold">
                          ✓ Active
                        </div>
                      ) : isOwned ? (
                        <button
                          onClick={() => handleSetActiveRank(rank.name)}
                          className="bg-green-500 text-white px-3 py-2 rounded-lg text-sm hover:bg-green-600 transition-colors font-semibold w-full"
                        >
                          Activate
                        </button>
                      ) : (
                        <button
                          onClick={() => handleBuyRank(rank.name)}
                          disabled={!canAfford}
                          className={`px-3 py-2 rounded-lg text-sm font-semibold w-full transition-colors ${
                            canAfford
                              ? 'bg-primary text-white hover:bg-primary-hover'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          {canAfford ? 'Buy' : 'Not enough coins'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {(!ranks || ranks.length === 0) && (
              <div className="text-center py-8 text-text-dark/60 dark:text-text-light/60">
                <div className="text-4xl mb-2">👑</div>
                <p>No ranks available yet!</p>
              </div>
            )}
          </div>
        )}

        {/* Empty states for other tabs */}
        {((activeTab === 'avatars' && avatars.length === 0) || 
          (activeTab === 'themes' && themes.length === 0)) && (
          <div className="text-center py-8 text-text-dark/60 dark:text-text-light/60">
            <div className="text-4xl mb-2">🛒</div>
            <p>No items available in this category yet!</p>
          </div>
        )}
      </div>
    </div>
  );
}
