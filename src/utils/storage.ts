export interface UserProgress {
  completedChapters: string[];
  streak: number;
  lastStudyDate: string;
  badges: string[];
  totalChapters: number;
}

export const getProgress = (): UserProgress => {
  const stored = localStorage.getItem('mindSketchProgress');
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    completedChapters: [],
    streak: 0,
    lastStudyDate: '',
    badges: [],
    totalChapters: 0
  };
};

export const saveProgress = (progress: UserProgress): void => {
  localStorage.setItem('mindSketchProgress', JSON.stringify(progress));
};

export const markChapterCompleted = (chapterId: string): void => {
  const progress = getProgress();
  if (!progress.completedChapters.includes(chapterId)) {
    progress.completedChapters.push(chapterId);
    
    // Update streak
    const today = new Date().toDateString();
    const lastDate = new Date(progress.lastStudyDate).toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    
    if (progress.lastStudyDate === '') {
      progress.streak = 1;
    } else if (lastDate === yesterday) {
      progress.streak += 1;
    } else if (lastDate !== today) {
      progress.streak = 1;
    }
    
    progress.lastStudyDate = today;
    
    // Award badges
    const newBadges = [];
    if (progress.completedChapters.length === 1 && !progress.badges.includes('first-chapter')) {
      newBadges.push('first-chapter');
    }
    if (progress.completedChapters.length === 5 && !progress.badges.includes('five-chapters')) {
      newBadges.push('five-chapters');
    }
    if (progress.streak === 7 && !progress.badges.includes('seven-day-streak')) {
      newBadges.push('seven-day-streak');
    }
    
    progress.badges.push(...newBadges);
    saveProgress(progress);
  }
};

export const getBadgeInfo = (badgeId: string) => {
  const badges = {
    'first-chapter': { name: 'First Steps', description: 'Completed your first chapter!', emoji: '🌟' },
    'five-chapters': { name: 'Knowledge Seeker', description: 'Completed 5 chapters!', emoji: '📚' },
    'seven-day-streak': { name: 'Consistent Learner', description: '7-day study streak!', emoji: '🔥' }
  };
  return badges[badgeId as keyof typeof badges];
};

export const getMotivationalQuote = (): string => {
  const quotes = [
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "Education is the most powerful weapon which you can use to change the world. - Nelson Mandela",
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "The expert in anything was once a beginner. - Helen Hayes",
    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
    "The beautiful thing about learning is that no one can take it away from you. - B.B. King"
  ];
  
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  return quotes[dayOfYear % quotes.length];
};
