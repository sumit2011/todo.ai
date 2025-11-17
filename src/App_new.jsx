import { useState, useEffect } from 'react';
import InstallPrompt from './components/InstallPrompt';
import AISuggestions from './components/AISuggestions';
import CelebrationToast from './components/CelebrationToast';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import TodoInput from './components/TodoInput';
import SortControl from './components/SortControl';
import BulkActions from './components/BulkActions';
import TodoList from './components/TodoList';
import TodoStats from './components/TodoStats';
import ViewControls from './components/ViewControls';
import { useTodos } from './hooks/useTodos';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  
  const [showCelebration, setShowCelebration] = useState(false);
  
  const [viewMode, setViewMode] = useState(() => {
    const saved = localStorage.getItem('viewMode');
    return saved || 'list';
  });
  
  const [density, setDensity] = useState(() => {
    const saved = localStorage.getItem('density');
    return saved || 'comfortable';
  });

  const {
    todos,
    inputValue,
    setInputValue,
    filter,
    setFilter,
    editingId,
    editText,
    setEditText,
    editPriority,
    setEditPriority,
    editCategory,
    setEditCategory,
    editDueDate,
    setEditDueDate,
    selectedPriority,
    setSelectedPriority,
    selectedCategory,
    setSelectedCategory,
    dueDate,
    setDueDate,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    showAdvanced,
    setShowAdvanced,
    aiSuggestions,
    aiEnabled,
    setAiEnabled,
    filteredTodos,
    activeTodos,
    completedTodos,
    handleInputChange,
    addTodo,
    toggleTodo,
    deleteTodo,
    startEdit,
    saveEdit,
    cancelEdit,
    clearCompleted,
    toggleAllComplete,
    handleAIBreakdown,
    addVerifiedTasks,
    dismissSuggestion,
    handleKeyPress
  } = useTodos();

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Show celebration when all tasks are completed
  useEffect(() => {
    const allComplete = todos.length > 0 && todos.every(t => t.completed);
    if (allComplete) {
      setShowCelebration(true);
    }
  }, [todos]);

  // Save view mode preference
  useEffect(() => {
    localStorage.setItem('viewMode', viewMode);
  }, [viewMode]);

  // Save density preference
  useEffect(() => {
    localStorage.setItem('density', density);
  }, [density]);

  const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Health', 'Other'];
  
  const PRIORITIES = {
    low: { label: 'Low', color: 'bg-green-100 text-green-700 border-green-300' },
    medium: { label: 'Medium', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
    high: { label: 'High', color: 'bg-red-100 text-red-700 border-red-300' }
  };

  const isDueSoon = (dueDate) => {
    if (!dueDate) return false;
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 2;
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <>
      <CelebrationToast 
        show={showCelebration}
        onClose={() => setShowCelebration(false)}
        darkMode={darkMode}
      />
    
      
      <div className={`min-h-screen transition-colors duration-300 ${
        darkMode 
          ? 'bg-gradient-to-br from-gray-900 to-gray-800' 
          : 'bg-gradient-to-br from-blue-50 to-indigo-100'
      } pt-0 pb-4 sm:pb-8 px-3 sm:px-4`}>
        <div className="max-w-3xl mx-auto">
          <div className={`rounded-2xl shadow-xl pt-0 pb-4 px-4 sm:pt-0 sm:pb-6 sm:px-6 md:pb-8 md:px-8 transition-colors duration-300 ${
            darkMode ? 'bg-gray-800 text-white' : 'bg-white'
          }`}>
            
            <Header 
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              aiEnabled={aiEnabled}
              setAiEnabled={setAiEnabled}
              activeTodos={activeTodos}
              completedTodos={completedTodos}
              filter={filter}
              setFilter={setFilter}
              totalTodos={todos.length}
            />

            <SearchBar 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              darkMode={darkMode}
            />

            {aiEnabled && aiSuggestions.length > 0 && (
              <AISuggestions 
                suggestions={aiSuggestions} 
                darkMode={darkMode}
                onDismiss={dismissSuggestion}
              />
            )}

            <TodoInput 
              inputValue={inputValue}
              setInputValue={setInputValue}
              handleInputChange={handleInputChange}
              handleKeyPress={handleKeyPress}
              aiEnabled={aiEnabled}
              handleAIBreakdown={handleAIBreakdown}
              addVerifiedTasks={addVerifiedTasks}
              showAdvanced={showAdvanced}
              setShowAdvanced={setShowAdvanced}
              addTodo={addTodo}
              darkMode={darkMode}
              selectedPriority={selectedPriority}
              setSelectedPriority={setSelectedPriority}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              dueDate={dueDate}
              setDueDate={setDueDate}
              categories={CATEGORIES}
            />

            <SortControl 
              sortBy={sortBy}
              setSortBy={setSortBy}
              darkMode={darkMode}
            />

            <BulkActions 
              todos={todos}
              completedTodos={completedTodos}
              toggleAllComplete={toggleAllComplete}
              clearCompleted={clearCompleted}
              darkMode={darkMode}
            />

            <ViewControls 
              viewMode={viewMode}
              setViewMode={setViewMode}
              density={density}
              setDensity={setDensity}
              darkMode={darkMode}
            />

            <TodoList 
              filteredTodos={filteredTodos}
              todos={todos}
              editingId={editingId}
              editText={editText}
              setEditText={setEditText}
              editPriority={editPriority}
              setEditPriority={setEditPriority}
              editCategory={editCategory}
              setEditCategory={setEditCategory}
              editDueDate={editDueDate}
              setEditDueDate={setEditDueDate}
              toggleTodo={toggleTodo}
              startEdit={startEdit}
              saveEdit={saveEdit}
              cancelEdit={cancelEdit}
              deleteTodo={deleteTodo}
              darkMode={darkMode}
              priorities={PRIORITIES}
              categories={CATEGORIES}
              isOverdue={isOverdue}
              isDueSoon={isDueSoon}
              viewMode={viewMode}
              density={density}
            />

            <TodoStats 
              totalTodos={todos.length}
              activeTodos={activeTodos}
              completedTodos={completedTodos}
              darkMode={darkMode}
            />

          </div>
        </div>
      </div>
      <InstallPrompt />
    </>
  );
}

export default App;
