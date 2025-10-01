import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const tasks = useQuery(api.tasks.get) || [];
  const addTask = useMutation(api.tasks.add);
  const toggleTask = useMutation(api.tasks.toggle);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const today = new Date();
  const todayString = today.toISOString().split('T')[0];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDate = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const getTasksForDate = (dateString: string) => {
    return tasks.filter(task => task.date === dateString);
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      await addTask({ title: newTaskTitle, date: selectedDate });
      setNewTaskTitle('');
    }
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  return (
    <div className="bg-white/80 dark:bg-bg-dark/80 rounded-3xl p-3 sm:p-6 shadow-lg border border-primary/10 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3 sm:gap-4">
        <h3 className="text-lg sm:text-2xl font-bold">📅 Study Calendar</h3>
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-1.5 sm:p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors text-sm sm:text-base"
          >
            ←
          </button>
          <span className="text-sm sm:text-xl font-semibold min-w-[120px] sm:min-w-[180px] text-center">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </span>
          <button
            onClick={() => navigateMonth(1)}
            className="p-1.5 sm:p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors text-sm sm:text-base"
          >
            →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-0.5 sm:gap-2 mb-3 sm:mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center font-semibold p-1 sm:p-2 text-xs sm:text-sm text-text-dark/70 dark:text-text-light/70">
            {day}
          </div>
        ))}
        
        {Array.from({ length: firstDay }, (_, i) => (
          <div key={`empty-${i}`} className="p-1 sm:p-2"></div>
        ))}
        
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const dateString = formatDate(currentDate.getFullYear(), currentDate.getMonth(), day);
          const dayTasks = getTasksForDate(dateString);
          const isToday = dateString === todayString;
          const isSelected = selectedDate === dateString;
          const completedTasks = dayTasks.filter(task => task.isCompleted).length;
          
          return (
            <div
              key={day}
              onClick={() => setSelectedDate(dateString)}
              className={`p-1 sm:p-2 text-center cursor-pointer rounded-lg transition-all hover:bg-primary/10 relative min-h-[32px] sm:min-h-[60px] flex flex-col justify-between border ${
                isToday 
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold shadow-lg border-blue-400 transform scale-105' 
                  : isSelected 
                  ? 'bg-primary/20 ring-2 ring-primary border-primary' 
                  : 'border-transparent hover:border-primary/30'
              }`}
            >
              <span className={`text-xs sm:text-sm font-medium ${isToday ? 'text-white drop-shadow-sm' : ''}`}>
                {day}
              </span>
              {dayTasks.length > 0 && (
                <div className="flex justify-center">
                  <div className={`w-1 h-1 sm:w-2 sm:h-2 rounded-full ${
                    completedTasks === dayTasks.length ? 'bg-green-400' : 'bg-orange-400'
                  } ${isToday ? 'bg-white' : ''}`}></div>
                </div>
              )}
              {isToday && (
                <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              )}
            </div>
          );
        })}
      </div>

      <div className="border-t border-primary/10 pt-3 sm:pt-4">
        <h4 className="font-semibold mb-2 sm:mb-3 text-sm sm:text-base">
          Tasks for {new Date(selectedDate).toLocaleDateString()}
          {selectedDate === todayString && <span className="text-blue-500 ml-2">📅 Today</span>}
        </h4>
        
        <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-2 mb-3 sm:mb-4">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 p-2 sm:p-3 rounded-xl bg-white/50 dark:bg-bg-dark/50 border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/50 outline-none text-sm sm:text-base"
          />
          <button
            type="submit"
            className="px-3 py-2 sm:px-4 sm:py-3 bg-primary text-white rounded-xl hover:bg-primary-hover transition-colors font-medium text-sm sm:text-base whitespace-nowrap"
          >
            Add Task
          </button>
        </form>

        <div className="space-y-2 max-h-28 sm:max-h-40 overflow-y-auto">
          {getTasksForDate(selectedDate).map(task => (
            <div
              key={task._id}
              onClick={() => toggleTask({ taskId: task._id })}
              className={`p-2 sm:p-3 rounded-xl cursor-pointer transition-all ${
                task.isCompleted
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 line-through'
                  : 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200'
              }`}
            >
              <span className="text-xs sm:text-base">{task.title}</span>
            </div>
          ))}
          {getTasksForDate(selectedDate).length === 0 && (
            <div className="text-center py-4 text-text-dark/60 dark:text-text-light/60 text-sm">
              No tasks for this day
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
