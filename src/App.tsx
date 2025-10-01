import { useState } from 'react';
import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { ThemeToggle } from './components/ThemeToggle';
import { BadgeDisplay } from './components/BadgeDisplay';
import { BadgesSection } from './components/BadgesSection';
import { RankDisplay } from './components/RankDisplay';
import { SubjectCard } from './components/SubjectCard';
import { getMotivationalQuote } from './utils/helpers';
import syllabusData from './data/syllabus.json';
import { GamificationStats } from './components/GamificationStats';
import { CompleteProfileForm } from './components/CompleteProfileForm';
import { AnimeClock } from './components/AnimeClock';
import { Calendar } from './components/Calendar';
import { Leaderboard } from './components/Leaderboard';
import { AnimeCompanion } from './components/AnimeCompanion';
import { PomodoroTimer } from './components/PomodoroTimer';
import { ShopModal } from './components/ShopModal';
import { ShareProgress } from './components/ShareProgress';
import { ProfileModal } from './components/ProfileModal';
import { AdminPanel } from './components/AdminPanel';
import { FriendsPanel } from './components/FriendsPanel';

export default function App() {
  const currentUser = useQuery(api.users.getCurrentUser);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isFriendsOpen, setIsFriendsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'dashboard' | 'badges' | 'subjects'>('dashboard');

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-bg-light via-purple-100 to-pink-100 dark:from-bg-dark dark:via-purple-900/20 dark:to-secondary/10 text-text-dark dark:text-text-light"
      style={currentUser?.themeUrl ? { 
        backgroundImage: `url(${currentUser.themeUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      } : {}}
    >
      <Header 
        onShopOpen={() => setIsShopOpen(true)} 
        onProfileOpen={() => setIsProfileOpen(true)}
        onAdminOpen={() => setIsAdminOpen(true)}
        onFriendsOpen={() => setIsFriendsOpen(true)}
        avatarUrl={currentUser?.avatarUrl}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <Content activeSection={activeSection} />
      </main>
      <Toaster richColors />
      <ShopModal isOpen={isShopOpen} onClose={() => setIsShopOpen(false)} />
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      {currentUser?.email === "kherudkarshubham27@gmail.com" && (
        <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
      )}
      <FriendsPanel isOpen={isFriendsOpen} onClose={() => setIsFriendsOpen(false)} />
    </div>
  );
}

function Header({ onShopOpen, onProfileOpen, onAdminOpen, onFriendsOpen, avatarUrl, activeSection, onSectionChange }: { 
  onShopOpen: () => void, 
  onProfileOpen: () => void, 
  onAdminOpen: () => void, 
  onFriendsOpen: () => void, 
  avatarUrl: string | null | undefined,
  activeSection: 'dashboard' | 'badges' | 'subjects',
  onSectionChange: (section: 'dashboard' | 'badges' | 'subjects') => void
}) {
  const currentUser = useQuery(api.users.getCurrentUser);
  const friendRequests = useQuery(api.users.getFriendRequests);
  const requestCount = friendRequests?.length ?? 0;

  return (
    <header className="sticky top-0 z-10 bg-white/80 dark:bg-bg-dark/80 backdrop-blur-sm border-b border-primary/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="text-xl sm:text-2xl animate-float">🧠</div>
            <h1 className="text-lg sm:text-xl font-bold">Mind Sketch</h1>
          </div>

          {/* Navigation Tabs */}
          <Authenticated>
            {currentUser?.class && (
              <div className="hidden sm:flex items-center space-x-2 bg-white/50 dark:bg-bg-dark/50 rounded-2xl p-1">
                {[
                  { key: 'dashboard', label: 'Dashboard', emoji: '📊' },
                  { key: 'badges', label: 'Badges', emoji: '🏅' },
                  { key: 'subjects', label: 'Subjects', emoji: '📚' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => onSectionChange(tab.key as any)}
                    className={`px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${
                      activeSection === tab.key
                        ? 'bg-primary text-white shadow-lg'
                        : 'hover:bg-primary/10'
                    }`}
                  >
                    <span className="mr-1">{tab.emoji}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </Authenticated>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <Authenticated>
              {currentUser?.email === "kherudkarshubham27@gmail.com" && (
                <button onClick={onAdminOpen} className="bg-primary/10 hover:bg-primary/20 p-1.5 sm:p-2 rounded-full text-lg sm:text-xl" title="Admin Panel">⚙️</button>
              )}
              <button onClick={onFriendsOpen} className="relative bg-primary/10 hover:bg-primary/20 p-1.5 sm:p-2 rounded-full text-lg sm:text-xl" title="Friends">
                🧑‍🤝‍🧑
                {requestCount > 0 && (
                  <span className="absolute -top-1 -right-1 block h-4 w-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                    {requestCount}
                  </span>
                )}
              </button>
              <button onClick={onShopOpen} className="bg-primary/10 hover:bg-primary/20 p-1.5 sm:p-2 rounded-full text-lg sm:text-xl" title="Shop">🛒</button>
              <button onClick={onProfileOpen} className="bg-primary/10 hover:bg-primary/20 p-1.5 sm:p-2 rounded-full" title="Profile">
                {avatarUrl ? <img src={avatarUrl} alt="avatar" className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover" /> : '🧑‍🎓'}
              </button>
            </Authenticated>
            <ThemeToggle />
            <SignOutButton />
          </div>
        </div>

        {/* Mobile Navigation */}
        <Authenticated>
          {currentUser?.class && (
            <div className="sm:hidden flex items-center space-x-1 pb-3 overflow-x-auto">
              {[
                { key: 'dashboard', label: 'Dashboard', emoji: '📊' },
                { key: 'badges', label: 'Badges', emoji: '🏅' },
                { key: 'subjects', label: 'Subjects', emoji: '📚' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => onSectionChange(tab.key as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    activeSection === tab.key
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-white/50 dark:bg-bg-dark/50 hover:bg-primary/10'
                  }`}
                >
                  <span className="mr-1">{tab.emoji}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </Authenticated>
      </div>
    </header>
  );
}

function Content({ activeSection }: { activeSection: 'dashboard' | 'badges' | 'subjects' }) {
  const currentUser = useQuery(api.users.getCurrentUser);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSubjectCategory, setActiveSubjectCategory] = useState<'science' | 'sst'>('science');

  if (currentUser === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <Unauthenticated>
        <div className="max-w-md mx-auto px-4">
          <div className="text-center mb-8">
            <div className="text-4xl sm:text-6xl mb-4 animate-float">🧠✨</div>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">Mind Sketch</h1>
            <p className="text-base sm:text-lg text-text-dark/80 dark:text-text-light/80">Your Interactive Study Companion</p>
            <p className="text-xs sm:text-sm text-text-dark/60 dark:text-text-light/60 mt-2">Class 9 & 10 Science and Social Science</p>
          </div>
          <SignInForm />
        </div>
      </Unauthenticated>

      <Authenticated>
        {currentUser && !currentUser.class && <CompleteProfileForm />}
        {currentUser && currentUser.class && (
          <>
            <WelcomeSection user={currentUser} />
            
            {activeSection === 'dashboard' && (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                  <GamificationStats />
                  <AnimeClock />
                  <BadgeDisplay />
                </div>

                <div className="mb-6 sm:mb-8">
                  <PomodoroTimer />
                </div>

                <div className="mb-6 sm:mb-8">
                  <Calendar />
                </div>

                <div className="mb-6 sm:mb-8">
                  <Leaderboard />
                </div>

                <div className="mb-6 sm:mb-8">
                  <ShareProgress />
                </div>
              </>
            )}

            {activeSection === 'badges' && (
              <BadgesSection />
            )}

            {activeSection === 'subjects' && (
              <>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-6 sm:mb-8">
                  <ClassDisplay selectedClass={currentUser.class} />
                  <SubjectCategorySelector selectedCategory={activeSubjectCategory} onCategoryChange={setActiveSubjectCategory} />
                </div>
                <div className="mb-6 sm:mb-8 max-w-2xl mx-auto">
                  <input 
                    type="text"
                    placeholder="🔍 Search for a chapter..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full p-3 sm:p-4 rounded-2xl bg-white/80 dark:bg-bg-dark/80 border-2 border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none transition-all shadow-lg shadow-primary/10 hover:shadow-primary/20 text-sm sm:text-base"
                  />
                </div>
                <SubjectsSection 
                  selectedClass={currentUser.class} 
                  searchQuery={searchQuery} 
                  activeCategory={activeSubjectCategory}
                />
              </>
            )}
            
            <AnimeCompanion />
          </>
        )}
      </Authenticated>
    </div>
  );
}

function WelcomeSection({ user }: { user: any }) {
  const quote = getMotivationalQuote();
  
  return (
    <div className="text-center mb-8 sm:mb-12 relative px-4">
      <div className="absolute -top-12 sm:-top-16 left-1/2 -translate-x-1/2 text-5xl sm:text-7xl animate-float" style={{ zIndex: -1 }}>
        {user.avatarUrl ? <img src={user.avatarUrl} alt="avatar" className="w-16 h-16 sm:w-24 sm:h-24 rounded-full object-cover" /> : '🧑‍🎓'}
      </div>
      <div className="flex items-center justify-center gap-2 mb-2">
        <RankDisplay />
        <h2 className="text-2xl sm:text-3xl font-bold">
          Welcome back, {user?.name || user?.email?.split('@')[0] || 'Student'}! 👋
        </h2>
      </div>
      <div className="bg-white/50 dark:bg-bg-dark/50 rounded-3xl p-4 sm:p-6 shadow-lg border border-primary/10 max-w-2xl mx-auto backdrop-blur-sm">
        <p className="italic text-sm sm:text-base">"{quote}"</p>
      </div>
    </div>
  );
}

function ClassDisplay({ selectedClass }: { selectedClass: '9' | '10' }) {
  return (
    <div className="rounded-3xl p-1 shadow-lg bg-gradient-to-r from-primary to-secondary">
      <div className="px-4 sm:px-6 py-2 sm:py-3 rounded-2xl font-bold text-white text-sm sm:text-base">
        Class {selectedClass}
      </div>
    </div>
  );
}

function SubjectCategorySelector({ selectedCategory, onCategoryChange }: { 
  selectedCategory: 'science' | 'sst'; 
  onCategoryChange: (category: 'science' | 'sst') => void; 
}) {
  return (
    <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-2 shadow-lg border border-primary/10">
      <div className="flex space-x-2">
        {(['science', 'sst'] as const).map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 sm:px-6 py-2 sm:py-3 rounded-2xl font-semibold transition-all duration-300 capitalize text-sm sm:text-base ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                : 'hover:bg-primary/10'
            }`}
          >
            {category === 'sst' ? 'Social Science' : 'Science'}
          </button>
        ))}
      </div>
    </div>
  );
}

function SubjectsSection({ selectedClass, searchQuery, activeCategory }: { 
  selectedClass: '9' | '10', 
  searchQuery: string,
  activeCategory: 'science' | 'sst' 
}) {
  const classData = syllabusData.classes[selectedClass];

  const SCIENCE_SUBJECTS = ['physics', 'chemistry', 'biology'];
  const SST_SUBJECTS = ['history', 'geography', 'pol-sci', 'economics'];

  const filteredSubjects = Object.entries(classData)
    .filter(([subjectKey]) => {
      if (activeCategory === 'science') {
        return SCIENCE_SUBJECTS.includes(subjectKey);
      }
      return SST_SUBJECTS.includes(subjectKey);
    })
    .map(([subjectKey, subject]) => {
      if (!searchQuery) {
        return { subjectKey, subject };
      }
      const filteredChapters = subject.chapters.filter(chapter => 
        chapter.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chapter.summary.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return { subjectKey, subject: { ...subject, chapters: filteredChapters } };
    });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
      {filteredSubjects.map(({ subjectKey, subject }) => (
        subject.chapters.length > 0 && (
          <SubjectCard
            key={subjectKey}
            title={subject.name}
            color={subject.color}
            chapters={subject.chapters}
            classNumber={selectedClass}
          />
        )
      ))}
    </div>
  );
}
