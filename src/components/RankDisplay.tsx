import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

interface RankDisplayProps {
  userId?: string;
  className?: string;
}

export function RankDisplay({ userId, className = "" }: RankDisplayProps) {
  const userRanks = useQuery(api.ranks.getUserRanks, userId ? { userId: userId as any } : {});
  const rankInfo = useQuery(
    api.ranks.getRankInfo, 
    userRanks?.activeRank ? { rankName: userRanks.activeRank } : "skip"
  );

  if (!userRanks?.activeRank || !rankInfo) {
    return null;
  }

  return (
    <span 
      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold shadow-sm ${className}`}
      style={{ 
        backgroundColor: rankInfo.color + '20',
        color: rankInfo.color,
        border: `1px solid ${rankInfo.color}40`
      }}
    >
      {rankInfo.emoji && <span className="mr-1">{rankInfo.emoji}</span>}
      {rankInfo.displayName}
    </span>
  );
}
