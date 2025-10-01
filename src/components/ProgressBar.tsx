import { getProgress } from '../utils/storage';

interface ProgressBarProps {
  totalChapters: number;
}

export const ProgressBar = ({ totalChapters }: ProgressBarProps) => {
  const progress = getProgress();
  const completedCount = progress.completedChapters.length;
  const percentage = totalChapters > 0 ? (completedCount / totalChapters) * 100 : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 transform hover:scale-105 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
          📊 Progress
        </h3>
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {completedCount}/{totalChapters}
        </span>
      </div>
      
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-4 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <span className="text-orange-500 mr-1">🔥</span>
            <span className="text-gray-600 dark:text-gray-400">
              {progress.streak} day streak
            </span>
          </div>
          <div className="flex items-center">
            <span className="text-yellow-500 mr-1">🏆</span>
            <span className="text-gray-600 dark:text-gray-400">
              {progress.badges.length} badges
            </span>
          </div>
        </div>
        <span className="text-purple-600 dark:text-purple-400 font-semibold">
          {percentage.toFixed(0)}%
        </span>
      </div>
    </div>
  );
};
