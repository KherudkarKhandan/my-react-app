import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

export const ShareProgress = () => {
  const progress = useQuery(api.progress.getUserProgress, {});
  
  const completedChaptersCount = progress?.chapterProgress?.filter(p => p.isCompleted).length || 0;
  const shareText = `🎓 Mind Sketch Progress Update!\n📚 Completed: ${completedChaptersCount} chapters\n🔥 Streak: ${progress?.streak || 0} days\n🏆 Badges: ${progress?.badges.length || 0}\n\nJoin me in learning! #MindSketch #StudyWithMe`;

  const shareOnWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  const shareOnTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
      <h3 className="text-lg font-bold mb-4">
        📤 Share Progress
      </h3>
      <div className="flex space-x-3">
        <button
          onClick={shareOnWhatsApp}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-2xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 shadow-lg shadow-green-500/20"
        >
          <span>📱</span>
          <span>WhatsApp</span>
        </button>
        <button
          onClick={shareOnTwitter}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-2xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 shadow-lg shadow-blue-500/20"
        >
          <span>🐦</span>
          <span>Twitter</span>
        </button>
      </div>
    </div>
  );
};
