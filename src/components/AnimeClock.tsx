import { useState, useEffect } from 'react';

export const AnimeClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-6 shadow-lg border border-primary/10 text-center backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
      <div className="text-4xl font-bold font-mono tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
        {time.toLocaleTimeString()}
      </div>
      <div className="text-sm text-text-dark/70 dark:text-text-light/70 mt-2">
        {formatDate(time)}
      </div>
    </div>
  );
};
