import { useState, useEffect } from 'react';

export const FuturisticClock = () => {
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
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 text-center transform hover:scale-105 transition-all duration-300">
      <div className="text-4xl font-bold text-gray-800 dark:text-white font-mono tracking-widest">
        {time.toLocaleTimeString()}
      </div>
      <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
        {formatDate(time)}
      </div>
    </div>
  );
};
