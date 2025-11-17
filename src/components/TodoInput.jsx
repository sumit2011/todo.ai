import React, { useEffect, useState } from 'react';
import { Plus, Tag, Wand2, Mic, MicOff } from 'lucide-react';
import { useVoiceInput } from '../hooks/useVoiceInput';
import TaskVerificationModal from './TaskVerificationModal';

function TodoInput({ 
  inputValue, 
  handleInputChange, 
  handleKeyPress, 
  aiEnabled, 
  handleAIBreakdown,
  addVerifiedTasks,
  showAdvanced,
  setShowAdvanced,
  addTodo,
  darkMode,
  selectedPriority,
  setSelectedPriority,
  selectedCategory,
  setSelectedCategory,
  dueDate,
  setDueDate,
  categories,
  setInputValue
}) {
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [suggestedTasks, setSuggestedTasks] = useState([]);

  const { 
    isListening, 
    transcript, 
    isSupported, 
    error: voiceError, 
    startListening, 
    stopListening,
    resetTranscript
  } = useVoiceInput();

  // Update input value when transcript changes
  useEffect(() => {
    if (transcript && !isListening) {
      setInputValue(transcript.trim());
      resetTranscript();
    }
  }, [transcript, isListening, setInputValue, resetTranscript]);

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleAIBreakdownClick = () => {
    const tasks = handleAIBreakdown();
    if (tasks.length > 0) {
      setSuggestedTasks(tasks);
      setShowVerificationModal(true);
    }
  };

  const handleConfirmTasks = (tasksToAdd) => {
    addVerifiedTasks(tasksToAdd);
    setShowVerificationModal(false);
    setSuggestedTasks([]);
  };

  const handleCancelModal = () => {
    setShowVerificationModal(false);
    setSuggestedTasks([]);
  };
  return (
    <div className="mb-4 sm:mb-6">
      <div className="flex flex-col sm:flex-row gap-2 mb-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={isListening ? transcript : inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder={isListening ? "Listening..." : aiEnabled ? "Add a new task... (AI will auto-detect category & priority)" : "Add a new task..."}
            className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 pr-12 text-sm sm:text-base border rounded-lg transition-all ${
              darkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-white border-gray-300'
            } ${
              isListening ? 'ring-2 ring-red-500 border-red-500' : 'focus:ring-2 focus:ring-indigo-500'
            } focus:outline-none`}
            disabled={isListening}
          />
          {isSupported && (
            <button
              onClick={handleVoiceToggle}
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all touch-manipulation active:scale-95 ${
                isListening
                  ? 'bg-red-500 text-white hover:bg-red-600 animate-pulse'
                  : darkMode
                  ? 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title={isListening ? 'Stop recording' : 'Start voice input'}
              aria-label={isListening ? 'Stop recording' : 'Start voice input'}
            >
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>
          )}
        </div>
        {aiEnabled && inputValue.length > 10 && (
          <button
            onClick={handleAIBreakdownClick}
            className={`px-4 py-2.5 rounded-lg border transition-colors flex items-center gap-1 hover:scale-105 active:scale-95 ${
              darkMode 
                ? 'bg-purple-900 border-purple-700 text-purple-200 hover:bg-purple-800' 
                : 'bg-purple-50 border-purple-300 text-purple-700 hover:bg-purple-100'
            }`}
            title="AI: Break down into subtasks"
          >
            <Wand2 size={16} />
            <span className=" text-xs">Ai Break Down</span>
          </button>
        )}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`px-4 py-2.5 rounded-lg border transition-colors ${
            darkMode 
              ? 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600' 
              : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
          title="Advanced options"
        >
          <Tag size={18} />
        </button>
        <button
          onClick={addTodo}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 font-medium text-sm sm:text-base"
        >
          <Plus size={18} className="sm:w-5 sm:h-5" />
          Add
        </button>
      </div>

      {/* Voice Error Message */}
      {voiceError && (
        <div className={`p-3 rounded-lg mb-2 flex items-start gap-2 ${
          darkMode ? 'bg-red-900/30 border border-red-700 text-red-200' : 'bg-red-50 border border-red-200 text-red-700'
        }`}>
          <MicOff size={16} className="flex-shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm">{voiceError}</p>
        </div>
      )}

      {/* Voice Listening Indicator */}
      {isListening && (
        <div className={`p-3 rounded-lg mb-2 flex items-center gap-3 ${
          darkMode ? 'bg-red-900/30 border border-red-700' : 'bg-red-50 border border-red-200'
        }`}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
          <p className={`text-sm font-medium ${
            darkMode ? 'text-red-200' : 'text-red-700'
          }`}>
            🎤 Listening... Speak now!
          </p>
          {transcript && (
            <p className={`text-xs ml-auto ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              "{transcript}"
            </p>
          )}
        </div>
      )}

      {/* Advanced Options */}
      {showAdvanced && (
        <div className={`p-4 rounded-lg border mt-2 ${
          darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'
        }`}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className={`block text-xs font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>Priority</label>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border text-sm ${
                  darkMode 
                    ? 'bg-gray-600 border-gray-500 text-white' 
                    : 'bg-white border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className={`block text-xs font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border text-sm ${
                  darkMode 
                    ? 'bg-gray-600 border-gray-500 text-white' 
                    : 'bg-white border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={`block text-xs font-medium mb-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border text-sm ${
                  darkMode 
                    ? 'bg-gray-600 border-gray-500 text-white' 
                    : 'bg-white border-gray-300'
                } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              />
            </div>
          </div>
        </div>
      )}

      {/* Task Verification Modal */}
      {showVerificationModal && (
        <TaskVerificationModal
          suggestedTasks={suggestedTasks}
          onConfirm={handleConfirmTasks}
          onCancel={handleCancelModal}
          darkMode={darkMode}
        />
      )}
    </div>
  );
}

export default TodoInput;
