// 🔮 AI-powered helper functions for smart task management

// ===============================
// 🔹 CONFIGURATION
// ===============================
const categoryKeywords = {
  Work: [
    'meeting', 'email', 'report', 'presentation', 'project', 'deadline',
    'client', 'call', 'review', 'proposal', 'analysis', 'conference',
    'interview', 'office', 'boss', 'colleague', 'team', 'assignment'
  ],
  Personal: [
    'family', 'friend', 'birthday', 'anniversary', 'hobby', 'read',
    'watch', 'learn', 'exercise', 'party', 'celebration', 'gift', 'home',
    'clean', 'organize', 'laundry', 'cook', 'bake', 'garden', 'pet'
  ],
  Shopping: [
    'buy', 'purchase', 'order', 'shop', 'grocery', 'store', 'amazon',
    'market', 'mall', 'cart', 'checkout', 'payment'
  ],
  Health: [
    'doctor', 'appointment', 'medicine', 'workout', 'gym', 'diet',
    'health', 'fitness', 'yoga', 'run', 'checkup', 'hospital', 'clinic',
    'therapy', 'dentist', 'prescription', 'vitamin', 'meditation'
  ],
  Other: [
    'travel', 'trip', 'vacation', 'flight', 'hotel', 'booking', 'lunch',
    'dinner', 'breakfast', 'restaurant', 'cafe', 'movie', 'concert',
    'show', 'ticket', 'reservation'
  ]
};

const priorityKeywords = {
  high: ['urgent', 'asap', 'important', 'critical', 'emergency', 'deadline', 'immediately', 'crucial'],
  medium: ['soon', 'should', 'need', 'required', 'necessary'],
  low: ['maybe', 'sometime', 'eventually', 'consider', 'possible']
};

// ===============================
// 🔹 HELPER FUNCTIONS
// ===============================
const textIncludesKeyword = (text, keywords) =>
  keywords.some(k => new RegExp(`\\b${k}\\b`, 'i').test(text));

const formatDate = (date) => date.toISOString().split('T')[0];

// ===============================
// 🔹 CATEGORY DETECTION
// ===============================
export const detectCategory = (text) => {
  const lower = text.toLowerCase();

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (category === 'Other') continue;
    if (textIncludesKeyword(lower, keywords)) return category;
  }

  return 'Personal';
};

// ===============================
// 🔹 PRIORITY DETECTION
// ===============================
export const detectPriority = (text) => {
  const lower = text.toLowerCase();
  for (const [level, keywords] of Object.entries(priorityKeywords)) {
    if (textIncludesKeyword(lower, keywords)) return level;
  }
  return 'medium';
};

// ===============================
// 🔹 SUGGESTIONS GENERATOR
// ===============================
export const generateSuggestions = (todos) => {
  const now = new Date();
  const suggestions = [];

  const activeTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);
  const completionRate = todos.length
    ? Math.round((completedTodos.length / todos.length) * 100)
    : 0;

  const getTasks = (filterFn) => todos.filter(filterFn);

  // 🔸 High-priority overload
  const highPriorityIncomplete = getTasks(t => t.priority === 'high' && !t.completed);
  if (highPriorityIncomplete.length > 3) {
    suggestions.push({
      type: 'warning',
      message: `⚠️ ${highPriorityIncomplete.length} high-priority tasks pending — focus on those first.`,
      action: 'filter-high-priority'
    });
  }

  // 🔸 Overdue & Due Soon
  const overdue = getTasks(t => t.dueDate && !t.completed && new Date(t.dueDate) < now);
  const dueSoon = getTasks(t => {
    if (!t.dueDate || t.completed) return false;
    const diffDays = Math.ceil((new Date(t.dueDate) - now) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 2;
  });

  if (overdue.length)
    suggestions.push({
      type: 'alert',
      message: `⏰ ${overdue.length} task${overdue.length > 1 ? 's are' : ' is'} overdue. Time to catch up!`,
      action: 'show-overdue'
    });

  if (dueSoon.length)
    suggestions.push({
      type: 'info',
      message: `📅 ${dueSoon.length} task${dueSoon.length > 1 ? 's' : ''} due within 2 days.`,
      action: 'show-due-soon'
    });

  // 🔸 Productivity Insights
  if (todos.length) {
    if (completionRate > 70) {
      suggestions.push({
        type: 'success',
        message: `🎉 Amazing! You've completed ${completionRate}% of your tasks — keep the streak going!`
      });
    } else if (completionRate < 30 && todos.length > 5) {
      suggestions.push({
        type: 'tip',
        message: `💡 Try breaking large tasks into smaller steps to gain momentum.`
      });
    }
  }

  // 🔸 Old Task Reminder
  const stale = getTasks(t => !t.completed && t.createdAt && (now - new Date(t.createdAt)) / 86400000 > 7);
  if (stale.length > 3) {
    suggestions.push({
      type: 'warning',
      message: `🕒 ${stale.length} tasks are over a week old. Review or update them.`,
    });
  }

  // 🔸 Time of Day Motivation
  const hour = now.getHours();
  if (activeTodos.length && completionRate < 50) {
    if (hour < 12)
      suggestions.push({ type: 'tip', message: '☀️ Morning boost: Complete 2 quick wins to start strong!' });
    else if (hour < 17)
      suggestions.push({ type: 'tip', message: '⚡ Afternoon push: Take a short break, then tackle your #1 task.' });
    else
      suggestions.push({ type: 'tip', message: '🌙 Reflect on progress and set tomorrow’s top priorities.' });
  }

  return suggestions;
};

// ===============================
// 🔹 TASK BREAKDOWN (AI-like)
// ===============================
const breakdownTemplates = {
  project: [
    'Define scope and goals', 'Plan timeline', 'Assign roles',
    'Execute milestones', 'Review progress', 'Finalize deliverables'
  ],
  report: [
    'Gather data', 'Analyze findings', 'Draft outline',
    'Write content', 'Edit and proofread', 'Submit final report'
  ],
  presentation: [
    'Outline key points', 'Gather visuals', 'Design slides',
    'Rehearse delivery', 'Prepare Q&A session'
  ],
  travel: [
    'Research destinations', 'Book transport & stay', 'Plan itinerary',
    'Pack essentials', 'Check documents and insurance'
  ],
  cleaning: [
    'Declutter space', 'Dust and vacuum', 'Organize items',
    'Mop and sanitize', 'Restock supplies'
  ],
  generic: [
    'Plan next steps', 'Gather resources', 'Execute task',
    'Review results', 'Mark as complete'
  ]
};

export const breakDownTask = (text) => {
  const lower = text.toLowerCase();
  for (const [key, steps] of Object.entries(breakdownTemplates)) {
    if (lower.includes(key)) return steps;
  }
  return breakdownTemplates.generic;
};

// ===============================
// 🔹 DUE DATE SUGGESTION
// ===============================
export const suggestDueDate = (text, priority) => {
  const now = new Date();
  const lower = text.toLowerCase();

  if (/\btoday\b|\basap\b/.test(lower)) return formatDate(now);
  if (/\btomorrow\b/.test(lower)) return formatDate(new Date(now.setDate(now.getDate() + 1)));
  if (/\bnext week\b/.test(lower)) return formatDate(new Date(now.setDate(now.getDate() + 7)));

  const daysToAdd = priority === 'high' ? 3 : priority === 'medium' ? 7 : 14;
  const future = new Date();
  future.setDate(future.getDate() + daysToAdd);
  return formatDate(future);
};
