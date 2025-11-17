import { Moon, Sun, Sparkles } from 'lucide-react';

function Header({ 
  darkMode, 
  setDarkMode, 
  aiEnabled, 
  setAiEnabled, 
  activeTodos, 
  completedTodos,
  filter,
  setFilter,
  totalTodos
}) {
  const handleFilterClick = (filterType) => {
    setFilter(filterType);
    // Scroll to task list from the top
    setTimeout(() => {
      const taskList = document.querySelector('[data-task-list]');
      if (taskList) {
        const headerHeight = 200; // Approximate header height
        const elementPosition = taskList.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - headerHeight;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 100);
  };

  return (
    <div className={`sticky top-0 z-50 mb-6 -mx-4 sm:-mx-6 md:-mx-8 backdrop-blur-xl ${
      darkMode 
        ? 'bg-gradient-to-b from-gray-800/98 to-gray-800/95 border-gray-700/50' 
        : 'bg-gradient-to-b from-white/98 to-white/95 border-gray-200/50'
    } border-b shadow-lg`}>
      {/* Top Section: Title and Controls */}
      <div className="flex flex-row justify-between items-center gap-4 px-4 sm:px-6 md:px-8 py-4 sm:py-5">
        <div className="flex-1 min-w-0">
          <h1 className={`text-2xl sm:text-3xl md:text-4xl font-extrabold mb-1.5 bg-gradient-to-r ${
            darkMode 
              ? 'from-purple-400 via-pink-400 to-indigo-400' 
              : 'from-purple-600 via-pink-600 to-indigo-600'
          } text-transparent bg-clip-text animate-gradient bg-[length:200%_auto] drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]`}>
            ✨ Ai T0D0
          </h1>
          <p className={`text-sm sm:text-base ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            <span className="inline-flex items-center gap-2 flex-wrap">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                darkMode ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-100 text-blue-700'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse"></span>
                {activeTodos} active
              </span>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
                darkMode ? 'bg-green-500/20 text-green-300' : 'bg-green-100 text-green-700'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                {completedTodos} done
              </span>
            </span>
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <button
            onClick={() => setAiEnabled(!aiEnabled)}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 border-2 touch-manipulation active:scale-95 ${
              aiEnabled
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-indigo-500 shadow-lg shadow-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/50'
                : darkMode
                ? 'bg-gray-700/80 hover:bg-gray-600 text-gray-400 border-gray-600/50 hover:border-gray-500'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-600 border-gray-300 hover:border-gray-400'
            }`}
            title={aiEnabled ? 'AI Assist Enabled' : 'AI Assist Disabled'}
          >
            <Sparkles size={18} className={aiEnabled ? 'animate-pulse' : ''} />
            <span className="hidden sm:inline">AI {aiEnabled ? 'ON' : 'OFF'}</span>
          </button>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2.5 rounded-xl transition-all duration-300 touch-manipulation active:scale-95 border-2 ${
              darkMode 
                ? 'bg-gray-700/80 hover:bg-gray-600 text-yellow-400 border-gray-600/50 hover:border-yellow-500/50 hover:shadow-lg hover:shadow-yellow-500/20' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300 hover:border-gray-400'
            }`}
            title="Toggle dark mode"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>

      {/* Bottom Section: Filter Buttons */}
      <div className="px-4 sm:px-6 md:px-8 pb-3 sm:pb-4">
        <div className="flex gap-1.5 sm:gap-3">
          <button
            onClick={() => handleFilterClick('all')}
            className={`flex-1 sm:flex-none px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 touch-manipulation active:scale-95 ${
              filter === 'all'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-500/40 ring-2 ring-indigo-400 hover:shadow-xl hover:shadow-indigo-500/50'
                : darkMode
                ? 'bg-gray-700/60 text-gray-300 hover:bg-gray-600 active:bg-gray-500 border border-gray-600/50'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300 border border-gray-300'
            }`}
            aria-label="Show all tasks"
          >
            All <span className={`ml-0.5 sm:ml-1 text-[10px] sm:text-xs ${filter === 'all' ? 'text-indigo-200' : ''}`}>({totalTodos})</span>
          </button>
          <button
            onClick={() => handleFilterClick('active')}
            className={`flex-1 sm:flex-none px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 touch-manipulation active:scale-95 ${
              filter === 'active'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-500/40 ring-2 ring-indigo-400 hover:shadow-xl hover:shadow-indigo-500/50'
                : darkMode
                ? 'bg-gray-700/60 text-gray-300 hover:bg-gray-600 active:bg-gray-500 border border-gray-600/50'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300 border border-gray-300'
            }`}
            aria-label="Show active tasks"
          >
            Active <span className={`ml-0.5 sm:ml-1 text-[10px] sm:text-xs ${filter === 'active' ? 'text-indigo-200' : ''}`}>({activeTodos})</span>
          </button>
          <button
            onClick={() => handleFilterClick('completed')}
            className={`flex-1 sm:flex-none px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 touch-manipulation active:scale-95 ${
              filter === 'completed'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-500/40 ring-2 ring-indigo-400 hover:shadow-xl hover:shadow-indigo-500/50'
                : darkMode
                ? 'bg-gray-700/60 text-gray-300 hover:bg-gray-600 active:bg-gray-500 border border-gray-600/50'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300 border border-gray-300'
            }`}
            aria-label="Show completed tasks"
          >
            Done <span className={`ml-0.5 sm:ml-1 text-[10px] sm:text-xs ${filter === 'completed' ? 'text-indigo-200' : ''}`}>({completedTodos})</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;
