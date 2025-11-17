import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { detectCategory, detectPriority, generateSuggestions, breakDownTask, suggestDueDate } from '../utils/aiHelpers';

export function useTodos() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editPriority, setEditPriority] = useState('medium');
  const [editCategory, setEditCategory] = useState('Personal');
  const [editDueDate, setEditDueDate] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('medium');
  const [selectedCategory, setSelectedCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [aiEnabled, setAiEnabled] = useState(true);

  // Save todos to localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Generate AI suggestions
  useEffect(() => {
    if (aiEnabled && todos.length > 0) {
      const suggestions = generateSuggestions(todos);
      setAiSuggestions(suggestions);
    } else {
      setAiSuggestions([]);
    }
  }, [todos, aiEnabled]);

  // AI-powered input analysis
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    
    if (aiEnabled && value.length > 5) {
      const detectedCategory = detectCategory(value);
      const detectedPriority = detectPriority(value);
      
      setSelectedCategory(detectedCategory);
      setSelectedPriority(detectedPriority);
      
      const suggestedDate = suggestDueDate(value, detectedPriority);
      if (!dueDate && suggestedDate) {
        setDueDate(suggestedDate);
      }
    }
  };

  const addTodo = () => {
    if (inputValue.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputValue,
        completed: false,
        priority: selectedPriority,
        category: selectedCategory,
        dueDate: dueDate || null,
        createdAt: new Date().toISOString()
      };
      setTodos([newTodo, ...todos]);
      setInputValue('');
      setDueDate('');
      setShowAdvanced(false);
    }
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    
    // Check if this completion makes all tasks complete
    const todoBeingCompleted = todos.find(t => t.id === id);
    const wasIncomplete = todoBeingCompleted && !todoBeingCompleted.completed;
    const allWillBeComplete = updatedTodos.length > 0 && updatedTodos.every(t => t.completed);
    
    // Trigger confetti if all tasks are now complete
    if (wasIncomplete && allWillBeComplete) {
      triggerConfetti();
    }
    
    setTodos(updatedTodos);
  };

  const triggerConfetti = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      // Fire confetti from different positions
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
    setEditPriority(todo.priority || 'medium');
    setEditCategory(todo.category || 'Personal');
    setEditDueDate(todo.dueDate || '');
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      setTodos(todos.map(todo =>
        todo.id === id ? { 
          ...todo, 
          text: editText, 
          priority: editPriority,
          category: editCategory,
          dueDate: editDueDate || null
        } : todo
      ));
    }
    setEditingId(null);
    setEditText('');
    setEditPriority('medium');
    setEditCategory('Personal');
    setEditDueDate('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
    setEditPriority('medium');
    setEditCategory('Personal');
    setEditDueDate('');
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const toggleAllComplete = () => {
    const allCompleted = todos.every(todo => todo.completed);
    
    // Trigger confetti if marking all as complete
    if (!allCompleted && todos.length > 0) {
      triggerConfetti();
    }
    
    setTodos(todos.map(todo => ({ ...todo, completed: !allCompleted })));
  };

  const handleAIBreakdown = () => {
    if (inputValue.trim()) {
      const subtasks = breakDownTask(inputValue);
      if (subtasks.length > 0) {
        const suggestedTasks = subtasks.map((subtask, index) => ({
          id: Date.now() + index,
          text: subtask,
          completed: false,
          priority: selectedPriority,
          category: selectedCategory,
          dueDate: dueDate || null,
          createdAt: new Date().toISOString()
        }));
        return suggestedTasks;
      }
    }
    return [];
  };

  const addVerifiedTasks = (tasksToAdd) => {
    if (tasksToAdd.length > 0) {
      setTodos([...tasksToAdd, ...todos]);
      setInputValue('');
      setDueDate('');
      setShowAdvanced(false);
    }
  };

  const dismissSuggestion = (index) => {
    setAiSuggestions(prev => prev.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  // Filter, search, and sort todos
  const getFilteredTodos = () => {
    let filtered = todos;

    // Apply status filter
    if (filter === 'active') {
      filtered = filtered.filter(todo => !todo.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(todo => todo.completed);
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(todo =>
        todo.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (todo.category && todo.category.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      } else if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return (priorityOrder[b.priority] || 2) - (priorityOrder[a.priority] || 2);
      } else if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      return 0;
    });

    return filtered;
  };

  const filteredTodos = getFilteredTodos();
  const activeTodos = todos.filter(todo => !todo.completed).length;
  const completedTodos = todos.filter(todo => todo.completed).length;

  return {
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
  };
}
