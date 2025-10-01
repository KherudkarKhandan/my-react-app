import { useState } from 'react';
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { toast } from 'sonner';

type ActionType = 'PDF' | 'VIDEO' | 'QUIZ' | 'MINDMAP';

interface Chapter {
  id: string;
  title: string;
  summary: string;
  pdfUrl: string;
  videoUrl: string;
  quizUrl: string;
  mindmapUrl: string;
}

interface SubjectCardProps {
  title: string;
  color: string;
  chapters: Chapter[];
  classNumber: string;
}

export const SubjectCard = ({ title, color, chapters }: SubjectCardProps) => {
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const progress = useQuery(api.progress.getUserProgress, {});
  const completeChapterMutation = useMutation(api.progress.completeChapter);

  const handleActionClick = (action: ActionType, chapterId: string, url: string) => {
    completeChapterMutation({ actionType: action, chapterId }).then((result) => {
      if (result?.xpGained) {
        toast.success(`+${result.xpGained} XP!`);
      }
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleChapterComplete = (chapterId: string) => {
    // Chapter completion is handled automatically by the completeChapter mutation
    toast.success("Chapter completed! 🎉");
  };

  const getColorClasses = (color: string) => {
    const colorMap = {
      green: 'from-green-400 to-cyan-400',
      orange: 'from-orange-400 to-pink-500',
      blue: 'from-blue-500 to-indigo-600',
      yellow: 'from-yellow-400 to-amber-500',
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const getIconForSubject = (title: string) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('physics')) return '⚛️';
    if (lowerTitle.includes('chemistry')) return '🧪';
    if (lowerTitle.includes('biology')) return '🧬';
    if (lowerTitle.includes('history')) return '📜';
    if (lowerTitle.includes('geography')) return '🌍';
    if (lowerTitle.includes('political')) return '🏛️';
    if (lowerTitle.includes('economics')) return '📈';
    return '📚';
  };

  const completedChaptersCount = progress?.chapterProgress?.filter(p => p.isCompleted && chapters.some(c => c.id === p.chapterId)).length || 0;
  const completionPercentage = chapters.length > 0 ? (completedChaptersCount / chapters.length) * 100 : 0;

  return (
    <div className="bg-white/60 dark:bg-bg-dark/60 rounded-3xl shadow-lg border border-primary/10 overflow-hidden backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
      <div className={`bg-gradient-to-r ${getColorClasses(color)} p-4 sm:p-6 text-white`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <span className="text-2xl sm:text-3xl">{getIconForSubject(title)}</span>
            <div>
              <h3 className="text-lg sm:text-xl font-bold">{title}</h3>
              <p className="text-white/90 text-sm sm:text-base">{chapters.length} chapters</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg sm:text-2xl font-bold">{completedChaptersCount}/{chapters.length}</div>
            <div className="text-xs sm:text-sm text-white/90">{Math.round(completionPercentage)}% complete</div>
          </div>
        </div>
        <div className="mt-3 sm:mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-white transition-all duration-500"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="space-y-2 sm:space-y-3">
          {chapters.map((chapter, index) => {
            const chapterProg = progress?.chapterProgress?.find(p => p.chapterId === chapter.id);
            const isCompleted = chapterProg?.isCompleted || false;
            const isExpanded = expandedChapter === chapter.id;
            
            const isActionDone = (action: ActionType) => chapterProg?.completedActions.includes(action) || false;

            return (
              <div key={chapter.id} className="border border-primary/10 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setExpandedChapter(isExpanded ? null : chapter.id)}
                  className="w-full p-3 sm:p-4 text-left hover:bg-primary/5 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold ${
                      isCompleted 
                        ? 'bg-green-500 text-white' 
                        : 'bg-primary/10'
                    }`}>
                      {isCompleted ? '✓' : index + 1}
                    </div>
                    <div>
                      <h4 className={`font-semibold text-sm sm:text-base ${isCompleted ? 'text-green-500' : ''}`}>
                        {chapter.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-text-dark/70 dark:text-text-light/70">{chapter.summary}</p>
                    </div>
                  </div>
                  <div className="text-primary/50 text-sm sm:text-base">
                    {isExpanded ? '▼' : '▶'}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-3 pb-3 sm:px-4 sm:pb-4 bg-primary/5">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-3">
                      <ActionButton action="PDF" chapterId={chapter.id} url={chapter.pdfUrl} isDone={isActionDone("PDF")} onClick={handleActionClick}>📄 PDF</ActionButton>
                      <ActionButton action="VIDEO" chapterId={chapter.id} url={chapter.videoUrl} isDone={isActionDone("VIDEO")} onClick={handleActionClick}>🎥 Video</ActionButton>
                      <ActionButton action="QUIZ" chapterId={chapter.id} url={chapter.quizUrl} isDone={isActionDone("QUIZ")} onClick={handleActionClick}>📝 Quiz</ActionButton>
                      <ActionButton action="MINDMAP" chapterId={chapter.id} url={chapter.mindmapUrl} isDone={isActionDone("MINDMAP")} onClick={handleActionClick}>🧠 Map</ActionButton>
                    </div>
                    
                    {!isCompleted && (
                      <button
                        onClick={() => handleChapterComplete(chapter.id)}
                        className="w-full mt-3 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors font-semibold text-sm sm:text-base"
                      >
                        ✓ Mark as Complete
                      </button>
                    )}
                    
                    {isCompleted && (
                      <div className="mt-3 text-center text-green-600 font-semibold text-sm sm:text-base">
                        ✅ Chapter Completed!
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ActionButton = ({ action, chapterId, url, isDone, onClick, children }: { action: ActionType, chapterId: string, url: string, isDone: boolean, onClick: (action: ActionType, chapterId: string, url: string) => void, children: React.ReactNode }) => {
  const colorClasses = {
    PDF: 'bg-red-500 hover:bg-red-600',
    VIDEO: 'bg-red-600 hover:bg-red-700',
    QUIZ: 'bg-blue-500 hover:bg-blue-600',
    MINDMAP: 'bg-purple-500 hover:bg-purple-600',
  };

  return (
    <button 
      onClick={() => onClick(action, chapterId, url)} 
      className={`relative flex items-center justify-center space-x-1 sm:space-x-2 text-white py-2 px-2 sm:px-4 rounded-lg transition-all transform hover:-translate-y-0.5 text-xs sm:text-sm ${colorClasses[action]} ${isDone ? 'opacity-60' : 'shadow-lg'}`}
    >
      {children}
      {isDone && <span className="absolute -top-1 -right-1 text-xs bg-green-500 rounded-full h-3 w-3 sm:h-4 sm:w-4 flex items-center justify-center border-2 border-white">✓</span>}
    </button>
  );
};
