import { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

interface FriendsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FriendsPanel({ isOpen, onClose }: FriendsPanelProps) {
  const friends = useQuery(api.users.getFriends);
  const friendRequests = useQuery(api.users.getFriendRequests);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-bg-dark rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">👥 Friends</h2>
          <button
            onClick={onClose}
            className="text-2xl hover:bg-primary/10 rounded-full p-2 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Friend Requests */}
        {friendRequests && friendRequests.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">📬 Friend Requests</h3>
            <div className="space-y-2">
              {friendRequests.map((request) => (
                <div key={request._id} className="bg-primary/10 rounded-2xl p-4 flex justify-between items-center">
                  <div>
                    <div className="font-semibold">{request.fromUser.name}</div>
                    <div className="text-sm text-text-dark/60 dark:text-text-light/60">{request.fromUser.email}</div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="bg-green-500 text-white px-3 py-1 rounded-lg text-sm">Accept</button>
                    <button className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm">Decline</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Friends List */}
        <div>
          <h3 className="text-lg font-semibold mb-3">👫 Your Friends</h3>
          {friends && friends.length > 0 ? (
            <div className="space-y-2">
              {friends.map((friend) => (
                <div key={friend._id} className="bg-white/50 dark:bg-bg-dark/50 rounded-2xl p-4">
                  <div className="font-semibold">{friend.name}</div>
                  <div className="text-sm text-text-dark/60 dark:text-text-light/60">{friend.email}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-text-dark/60 dark:text-text-light/60">
              <div className="text-4xl mb-2">👥</div>
              <p>No friends yet. Start by sending friend requests!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
