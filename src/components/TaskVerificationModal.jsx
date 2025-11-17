import { X, Check, Sparkles } from 'lucide-react';
import { useState } from 'react';

function TaskVerificationModal({ suggestedTasks, onConfirm, onCancel, darkMode }) {
  const [selectedTasks, setSelectedTasks] = useState(
    suggestedTasks.map((_, index) => index)
  );

  const toggleTask = (index) => {
    setSelectedTasks(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const toggleAll = () => {
    if (selectedTasks.length === suggestedTasks.length) {
      setSelectedTasks([]);
    } else {
      setSelectedTasks(suggestedTasks.map((_, index) => index));
    }
  };

  const handleConfirm = () => {
    const tasksToAdd = suggestedTasks.filter((_, index) => 
      selectedTasks.includes(index)
    );
    onConfirm(tasksToAdd);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm animate-slide-up">
      <div className={`w-full max-w-2xl rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] sm:max-h-[85vh] flex flex-col ${
        darkMode 
          ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-t sm:border border-gray-700' 
          : 'bg-gradient-to-br from-white to-gray-50 border-t sm:border border-gray-200'
      }`}>
        {/* Header */}
        <div className={`px-4 sm:px-6 py-4 sm:py-4 border-b flex items-center justify-between flex-shrink-0 ${
          darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50/50'
        }`}>
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex-shrink-0">
              <Sparkles size={18} className="sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className={`text-lg sm:text-xl font-bold truncate ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                AI Suggested Tasks
              </h2>
              <p className={`text-xs sm:text-sm ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {selectedTasks.length} of {suggestedTasks.length} selected
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className={`p-2 sm:p-2 rounded-lg transition-all touch-manipulation active:scale-95 flex-shrink-0 ${
              darkMode 
                ? 'hover:bg-gray-700 text-gray-400 hover:text-white active:bg-gray-600' 
                : 'hover:bg-gray-200 text-gray-600 hover:text-gray-900 active:bg-gray-300'
            }`}
            aria-label="Close modal"
          >
            <X size={20} className="sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Task List */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 flex-1 overflow-y-auto overscroll-contain">
          {/* Select All Button */}
          <button
            onClick={toggleAll}
            className={`w-full mb-3 sm:mb-4 px-4 py-3 sm:py-2.5 rounded-xl font-bold text-sm sm:text-sm transition-all touch-manipulation active:scale-95 flex items-center justify-center gap-2 ${
              selectedTasks.length === suggestedTasks.length
                ? darkMode
                  ? 'bg-indigo-500/20 text-indigo-300 border-2 border-indigo-500/50'
                  : 'bg-indigo-100 text-indigo-700 border-2 border-indigo-300'
                : darkMode
                ? 'bg-gray-700 text-gray-300 border-2 border-gray-600'
                : 'bg-gray-100 text-gray-700 border-2 border-gray-300'
            }`}
          >
            <Check size={18} className="sm:w-4 sm:h-4" />
            {selectedTasks.length === suggestedTasks.length ? 'Deselect All' : 'Select All'}
          </button>

          {/* Task Items */}
          <div className="space-y-2 sm:space-y-3 pb-2">
            {suggestedTasks.map((task, index) => (
              <div
                key={task.id}
                onClick={() => toggleTask(index)}
                className={`p-3 sm:p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 touch-manipulation active:scale-95 ${
                  selectedTasks.includes(index)
                    ? darkMode
                      ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-indigo-500/50 shadow-lg shadow-indigo-500/20'
                      : 'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-300 shadow-lg shadow-indigo-500/20'
                    : darkMode
                    ? 'bg-gray-700/50 border-gray-600 active:border-gray-500'
                    : 'bg-white border-gray-300 active:border-gray-400'
                }`}
              >
                <div className="flex items-start gap-2.5 sm:gap-3">
                  {/* Checkbox */}
                  <div className={`flex-shrink-0 w-6 h-6 sm:w-5 sm:h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                    selectedTasks.includes(index)
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 border-indigo-500'
                      : darkMode
                      ? 'border-gray-500'
                      : 'border-gray-400'
                  }`}>
                    {selectedTasks.includes(index) && (
                      <Check size={16} className="sm:w-3.5 sm:h-3.5 text-white" strokeWidth={3} />
                    )}
                  </div>

                  {/* Task Content */}
                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-sm sm:text-base mb-2 leading-snug ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {task.text}
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {task.priority && (
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                          task.priority === 'high'
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                            : task.priority === 'medium'
                            ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                            : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        }`}>
                          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                        </span>
                      )}
                      {task.category && (
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                          darkMode 
                            ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' 
                            : 'bg-indigo-100 text-indigo-700 border border-indigo-300'
                        }`}>
                          {task.category}
                        </span>
                      )}
                      {task.dueDate && (
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                          darkMode 
                            ? 'bg-gray-600/50 text-gray-300 border border-gray-500/30' 
                            : 'bg-gray-200 text-gray-700 border border-gray-300'
                        }`}>
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className={`px-4 sm:px-6 py-3 sm:py-4 border-t flex gap-2 sm:gap-3 flex-shrink-0 ${
          darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-gray-50/50'
        }`}>
          <button
            onClick={onCancel}
            className={`flex-1 px-4 py-3.5 sm:py-3 rounded-xl font-bold text-sm sm:text-base transition-all touch-manipulation active:scale-95 ${
              darkMode
                ? 'bg-gray-700 text-gray-300 active:bg-gray-600 border border-gray-600'
                : 'bg-gray-200 text-gray-700 active:bg-gray-300 border border-gray-300'
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={selectedTasks.length === 0}
            className={`flex-1 px-4 py-3.5 sm:py-3 rounded-xl font-bold text-sm sm:text-base transition-all touch-manipulation flex items-center justify-center gap-2 ${
              selectedTasks.length === 0
                ? darkMode
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed opacity-50'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white active:from-indigo-700 active:to-purple-700 shadow-lg active:shadow-xl active:scale-95'
            }`}
          >
            <Check size={18} className="sm:w-[18px] sm:h-[18px]" />
            <span className="truncate">Add {selectedTasks.length} Task{selectedTasks.length !== 1 ? 's' : ''}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskVerificationModal;
