import { useState, useEffect } from 'react';
import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function PomodoroTimer() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const completePomodoroSession = useMutation(api.progress.completePomodoroSession);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          // Timer finished
          setIsActive(false);
          if (isBreak) {
            setMinutes(25);
            setIsBreak(false);
          } else {
            // Completed a pomodoro session
            completePomodoroSession();
            setMinutes(5);
            setIsBreak(true);
          }
          setSeconds(0);
        }
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      if (interval) clearInterval(interval);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, minutes, seconds, isBreak, completePomodoroSession]);

  const toggle = () => {
    setIsActive(!isActive);
  };

  const reset = () => {
    setIsActive(false);
    setMinutes(25);
    setSeconds(0);
    setIsBreak(false);
  };

  return (
    <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-3 sm:p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
      <h3 className="text-lg sm:text-2xl font-bold mb-3 sm:mb-6 text-center">
        🍅 Pomodoro Timer
      </h3>
      
      <div className="text-center">
        <div className="text-3xl sm:text-6xl font-mono font-bold mb-3 sm:mb-6 text-primary">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        
        <div className="mb-3 sm:mb-6">
          <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${
            isBreak 
              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
              : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-200'
          }`}>
            {isBreak ? 'Break Time' : 'Focus Time'}
          </span>
        </div>
        
        <div className="flex justify-center space-x-2 sm:space-x-4">
          <button
            onClick={toggle}
            className={`px-3 sm:px-6 py-2 sm:py-3 rounded-2xl font-semibold transition-all text-sm sm:text-base ${
              isActive
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-primary hover:bg-primary-hover text-white'
            }`}
          >
            {isActive ? 'Pause' : 'Start'}
          </button>
          
          <button
            onClick={reset}
            className="px-3 sm:px-6 py-2 sm:py-3 rounded-2xl font-semibold bg-gray-500 hover:bg-gray-600 text-white transition-all text-sm sm:text-base"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
