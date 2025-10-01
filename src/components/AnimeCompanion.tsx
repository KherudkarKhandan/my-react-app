import { useState, useEffect } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

const companionMessages = [
  'The journey of a thousand miles begins with a single step.', 
  'Believe it!', 
  'Hard work pays off!',
  'Let\'s rock this study session!', 
  'You\'ve got the power!', 
  'Sing your way to success!',
  'Calculating optimal study path...', 
  'BEEP BOOP. LEARNING MODE ACTIVATED.', 
  'Success probability: 99.9%.',
  'What does the fox say? Study hard!', 
  'Stay clever like a fox!', 
  'Let\'s outsmart these subjects!',
];

export const AnimeCompanion = () => {
  const currentUser = useQuery(api.users.getCurrentUser);
  const [message, setMessage] = useState(companionMessages[0]);
  const [showBubble, setShowBubble] = useState(false);

  const avatarUrl = currentUser?.avatarUrl;

  useEffect(() => {
    setShowBubble(true);
    const hideTimeout = setTimeout(() => setShowBubble(false), 4000);

    const messageInterval = setInterval(() => {
      const randomMessageIndex = Math.floor(Math.random() * companionMessages.length);
      setMessage(companionMessages[randomMessageIndex]);
      setShowBubble(true);
      setTimeout(() => setShowBubble(false), 4000);
    }, 15000); // Show a message every 15 seconds

    return () => {
      clearInterval(messageInterval);
      clearTimeout(hideTimeout);
    }
  }, []);

  const triggerMessage = () => {
    const randomMessageIndex = Math.floor(Math.random() * companionMessages.length);
    setMessage(companionMessages[randomMessageIndex]);
    setShowBubble(true);
    setTimeout(() => setShowBubble(false), 4000);
  };

  return (
    <div className="fixed bottom-5 right-5 z-20 group">
      <div 
        className={`absolute bottom-full right-0 mb-2 w-48 bg-white dark:bg-bg-dark p-3 rounded-2xl shadow-lg border border-primary/10 transition-all duration-300 origin-bottom-right ${showBubble ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}
        style={{ transform: showBubble ? 'translateY(0)' : 'translateY(10px)' }}
      >
        <p className="text-sm text-text-dark dark:text-text-light">"{message}"</p>
        <div className="absolute right-4 -bottom-2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white dark:border-t-bg-dark"></div>
      </div>
      <div 
        className="w-20 h-20 cursor-pointer transition-transform duration-300 group-hover:scale-110 animate-float"
        onClick={triggerMessage}
      >
        {avatarUrl ? <img src={avatarUrl} alt="Companion" className="w-full h-full object-cover rounded-full" /> : <span className="text-6xl">🧑‍🎓</span>}
      </div>
    </div>
  );
};
