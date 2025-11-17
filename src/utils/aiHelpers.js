// AI-powered helper functions for smart task management

// Keywords for auto-categorization
const categoryKeywords = {
  Work: [
    'meeting', 'email', 'report', 'presentation', 'project', 'deadline', 'client', 
    'call', 'review', 'document', 'proposal', 'analysis', 'conference', 'interview',
    'office', 'boss', 'colleague', 'team', 'task', 'assignment', 'submission'
  ],
  Personal: [
    'family', 'friend', 'birthday', 'anniversary', 'hobby', 'read', 'watch', 
    'learn', 'practice', 'exercise', 'party', 'celebration', 'gift', 'home', 
    'house', 'clean', 'organize', 'laundry', 'cook', 'bake', 'garden', 'pet'
  ],
  Shopping: [
    'buy', 'purchase', 'order', 'shop', 'grocery', 'groceries', 'store', 
    'amazon', 'market', 'mall', 'online', 'cart', 'checkout', 'payment'
  ],
  Health: [
    'doctor', 'appointment', 'medicine', 'workout', 'gym', 'exercise', 'diet', 
    'health', 'fitness', 'yoga', 'run', 'checkup', 'hospital', 'clinic', 
    'therapy', 'dentist', 'prescription', 'vitamins', 'meditation'
  ],
  Other: [
    'travel', 'trip', 'vacation', 'tour', 'flight', 'hotel', 'booking', 
    'lunch', 'dinner', 'breakfast', 'restaurant', 'cafe', 'eat', 'food',
    'movie', 'concert', 'show', 'ticket', 'reservation'
  ]
};

// Keywords for priority detection
const priorityKeywords = {
  high: ['urgent', 'asap', 'important', 'critical', 'emergency', 'deadline', 'immediately', 'crucial'],
  medium: ['soon', 'should', 'need', 'required', 'necessary'],
  low: ['maybe', 'sometime', 'eventually', 'consider', 'think about', 'when possible']
};

// Auto-detect category based on task text
export const detectCategory = (text) => {
  const lowerText = text.toLowerCase();
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (category === 'Other') continue;
    
    for (const keyword of keywords) {
      if (lowerText.includes(keyword)) {
        return category;
      }
    }
  }
  
  return 'Personal'; // Default category
};

// Auto-detect priority based on task text
export const detectPriority = (text) => {
  const lowerText = text.toLowerCase();
  
  for (const [priority, keywords] of Object.entries(priorityKeywords)) {
    for (const keyword of keywords) {
      if (lowerText.includes(keyword)) {
        return priority;
      }
    }
  }
  
  return 'medium'; // Default priority
};

// Generate smart task suggestions based on existing tasks
export const generateSuggestions = (todos) => {
  const suggestions = [];
  const now = new Date();
  const categories = {};
  
  // Analyze existing tasks
  todos.forEach(todo => {
    if (!categories[todo.category]) {
      categories[todo.category] = [];
    }
    categories[todo.category].push(todo);
  });
  
  // Calculate counts
  const activeTodos = todos.filter(todo => !todo.completed).length;
  const completedTodos = todos.filter(todo => todo.completed).length;
  
  // Check for incomplete high-priority tasks
  const highPriorityIncomplete = todos.filter(t => t.priority === 'high' && !t.completed);
  if (highPriorityIncomplete.length > 3) {
    suggestions.push({
      type: 'warning',
      message: `You have ${highPriorityIncomplete.length} high-priority tasks pending. Consider focusing on these first.`,
      action: 'filter-high-priority'
    });
  }
  
  // Check for overdue tasks
  const overdue = todos.filter(t => {
    if (!t.dueDate || t.completed) return false;
    return new Date(t.dueDate) < now;
  });
  if (overdue.length > 0) {
    suggestions.push({
      type: 'alert',
      message: `${overdue.length} task${overdue.length > 1 ? 's are' : ' is'} overdue. Time to catch up!`,
      action: 'show-overdue'
    });
  }
  
  // Check for tasks due soon
  const dueSoon = todos.filter(t => {
    if (!t.dueDate || t.completed) return false;
    const due = new Date(t.dueDate);
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 2;
  });
  if (dueSoon.length > 0) {
    suggestions.push({
      type: 'info',
      message: `${dueSoon.length} task${dueSoon.length > 1 ? 's are' : ' is'} due within 2 days.`,
      action: 'show-due-soon'
    });
  }
  
  // Productivity insights
  const completedToday = todos.filter(t => {
    if (!t.completed) return false;
    // Check if completed today (simplified)
    return true; // In real app, track completion date
  });
  
  // Calculate completion rate
  const completionRate = todos.length > 0 
    ? (todos.filter(t => t.completed).length / todos.length * 100).toFixed(0) 
    : 0;
  
  if (todos.length > 0) {
    if (completionRate > 70) {
      suggestions.push({
        type: 'success',
        message: `Great job! You've completed ${completionRate}% of your tasks. Keep it up! 🎉`,
        action: null
      });
    } else if (completionRate < 30 && todos.length > 5) {
      suggestions.push({
        type: 'tip',
        message: `Try breaking down large tasks into smaller, manageable steps for better progress.`,
        action: null
      });
    }
  }
  
  // Category balance suggestion
  const workTasks = categories['Work']?.length || 0;
  const personalTasks = categories['Personal']?.length || 0;
  if (workTasks > personalTasks * 3 && workTasks > 5) {
    suggestions.push({
      type: 'tip',
      message: `You have many work tasks. Don't forget to schedule some personal time! 🌟`,
      action: null
    });
  }

  // Birthday/Event planning insights
  const birthdayTasks = todos.filter(t => 
    t.text.toLowerCase().includes('birthday') || 
    t.text.toLowerCase().includes('party') ||
    t.text.toLowerCase().includes('celebration') ||
    t.text.toLowerCase().includes('anniversary')
  );
  if (birthdayTasks.length > 0 && !birthdayTasks.some(t => t.completed)) {
    const upcomingEvent = birthdayTasks.find(t => {
      if (!t.dueDate) return false;
      const daysUntil = Math.ceil((new Date(t.dueDate) - now) / (1000 * 60 * 60 * 24));
      return daysUntil >= 0 && daysUntil <= 7;
    });
    if (upcomingEvent) {
      suggestions.push({
        type: 'info',
        message: `🎉 Special event coming up! Don't forget: gift, invitations, venue, and celebration planning!`,
        action: null
      });
    }
  }

  // Travel/Tour planning insights
  const travelTasks = todos.filter(t => 
    t.text.toLowerCase().includes('travel') || 
    t.text.toLowerCase().includes('trip') ||
    t.text.toLowerCase().includes('tour') ||
    t.text.toLowerCase().includes('vacation') ||
    t.text.toLowerCase().includes('flight') ||
    t.text.toLowerCase().includes('hotel')
  );
  if (travelTasks.length > 0 && !travelTasks.every(t => t.completed)) {
    suggestions.push({
      type: 'info',
      message: `✈️ Travel plans detected! Checklist: passport, tickets, hotel, packing, insurance, and itinerary.`,
      action: null
    });
  }

  // Meal/Dining reminders
  const mealTasks = todos.filter(t => 
    t.text.toLowerCase().includes('lunch') || 
    t.text.toLowerCase().includes('dinner') ||
    t.text.toLowerCase().includes('breakfast') ||
    t.text.toLowerCase().includes('restaurant') ||
    t.text.toLowerCase().includes('cafe')
  );
  if (mealTasks.length > 0) {
    const todayMeals = mealTasks.filter(t => {
      if (!t.dueDate) return false;
      const taskDate = new Date(t.dueDate).toDateString();
      return taskDate === now.toDateString();
    });
    if (todayMeals.length > 0 && !todayMeals.every(t => t.completed)) {
      suggestions.push({
        type: 'info',
        message: `🍽️ You have ${todayMeals.length} meal plan${todayMeals.length > 1 ? 's' : ''} today. Bon appétit!`,
        action: null
      });
    }
  }

  // Home/Household tasks
  const homeTasks = todos.filter(t => 
    t.text.toLowerCase().includes('home') || 
    t.text.toLowerCase().includes('house') ||
    t.text.toLowerCase().includes('clean') ||
    t.text.toLowerCase().includes('organize') ||
    t.text.toLowerCase().includes('laundry')
  );
  if (homeTasks.length > 3 && homeTasks.filter(t => !t.completed).length > 2) {
    suggestions.push({
      type: 'tip',
      message: `🏠 Multiple home tasks pending. Batch them together for efficiency - tackle all at once!`,
      action: null
    });
  }

  // Shopping reminders
  const shoppingTasks = categories['Shopping']?.filter(t => !t.completed) || [];
  if (shoppingTasks.length > 5) {
    suggestions.push({
      type: 'tip',
      message: `🛒 ${shoppingTasks.length} shopping items! Create a consolidated list to save time and money.`,
      action: null
    });
  }

  // Health & Wellness insights
  const healthTasks = categories['Health']?.filter(t => !t.completed) || [];
  if (healthTasks.length > 0) {
    const appointments = healthTasks.filter(t => 
      t.text.toLowerCase().includes('appointment') || 
      t.text.toLowerCase().includes('doctor') ||
      t.text.toLowerCase().includes('dentist') ||
      t.text.toLowerCase().includes('checkup')
    );
    if (appointments.length > 0) {
      suggestions.push({
        type: 'info',
        message: `💊 Health appointments scheduled. Bring: insurance card, ID, and list of medications!`,
        action: null
      });
    }
  }

  // Weekend planning
  const today = now.getDay();
  if (today === 5 || today === 6) { // Friday or Saturday
    const weekendTasks = todos.filter(t => {
      if (!t.dueDate || t.completed) return false;
      const taskDay = new Date(t.dueDate).getDay();
      return taskDay === 0 || taskDay === 6; // Sunday or Saturday
    });
    if (weekendTasks.length > 0) {
      suggestions.push({
        type: 'success',
        message: `🎯 Weekend ahead! ${weekendTasks.length} task${weekendTasks.length > 1 ? 's' : ''} planned. Make it productive!`,
        action: null
      });
    }
  }

  // Monday motivation
  if (today === 1 && activeTodos > 0) { // Monday
    suggestions.push({
      type: 'tip',
      message: `💪 New week, fresh start! Prioritize your top 3 tasks to set the tone for success.`,
      action: null
    });
  }

  // Friday wrap-up
  if (today === 5 && completedTodos > 0) { // Friday
    suggestions.push({
      type: 'success',
      message: `🎊 Friday vibes! You've completed ${completedTodos} task${completedTodos > 1 ? 's' : ''} this week. Well done!`,
      action: null
    });
  }

  // Motivational insights based on time of day
  const hour = now.getHours();
  if (activeTodos > 0 && completionRate < 50) {
    if (hour >= 6 && hour < 12) {
      suggestions.push({
        type: 'tip',
        message: `☀️ Good morning! Start strong - complete 2-3 quick wins to build momentum.`,
        action: null
      });
    } else if (hour >= 12 && hour < 17) {
      suggestions.push({
        type: 'tip',
        message: `⚡ Afternoon slump? Take a 5-min break, hydrate, then tackle your #1 priority.`,
        action: null
      });
    } else if (hour >= 17 && hour < 22) {
      suggestions.push({
        type: 'tip',
        message: `🌙 Evening reflection: Review today's wins and set tomorrow's top 3 priorities.`,
        action: null
      });
    }
  }

  // Procrastination detection
  const oldTasks = todos.filter(t => {
    if (t.completed || !t.createdAt) return false;
    const daysSinceCreated = Math.floor((now - new Date(t.createdAt)) / (1000 * 60 * 60 * 24));
    return daysSinceCreated > 7;
  });
  if (oldTasks.length > 3) {
    suggestions.push({
      type: 'warning',
      message: `⏰ ${oldTasks.length} tasks are over a week old. Break them down or delete if no longer relevant.`,
      action: null
    });
  }

  // Streak motivation
  if (completionRate === 100 && todos.length >= 5) {
    suggestions.push({
      type: 'success',
      message: `🏆 Perfect score! All tasks completed. You're on fire! Keep the momentum going!`,
      action: null
    });
  }

  // Entertainment/Leisure reminder
  const entertainmentTasks = todos.filter(t =>
    t.text.toLowerCase().includes('movie') ||
    t.text.toLowerCase().includes('concert') ||
    t.text.toLowerCase().includes('show') ||
    t.text.toLowerCase().includes('game')
  );
  if (entertainmentTasks.length > 0 && !entertainmentTasks.every(t => t.completed)) {
    suggestions.push({
      type: 'info',
      message: `🎬 Entertainment planned! Don't forget to book tickets and check showtimes.`,
      action: null
    });
  }
  
  return suggestions;
};

// Break down a complex task into subtasks using AI-like logic
export const breakDownTask = (taskText) => {
  const lowerText = taskText.toLowerCase();
  const subtasks = [];
  
  // Project-related task breakdown
  if (lowerText.includes('project')) {
    subtasks.push('Plan project scope and requirements');
    subtasks.push('Create project timeline');
    subtasks.push('Assign resources and responsibilities');
    subtasks.push('Execute and monitor progress');
    subtasks.push('Review and finalize deliverables');
  }
  // Report-related task breakdown
  else if (lowerText.includes('report')) {
    subtasks.push('Gather necessary data and information');
    subtasks.push('Analyze and organize findings');
    subtasks.push('Create report outline');
    subtasks.push('Write first draft');
    subtasks.push('Review and edit');
    subtasks.push('Finalize and submit report');
  }
  // Presentation-related task breakdown
  else if (lowerText.includes('presentation')) {
    subtasks.push('Define presentation objectives');
    subtasks.push('Research and gather content');
    subtasks.push('Create presentation outline');
    subtasks.push('Design slides');
    subtasks.push('Practice delivery');
    subtasks.push('Prepare for Q&A');
  }
  // Event planning breakdown
  else if (lowerText.includes('event') || lowerText.includes('party') || lowerText.includes('meeting')) {
    subtasks.push('Set date and time');
    subtasks.push('Create guest/attendee list');
    subtasks.push('Book venue or send invitations');
    subtasks.push('Plan agenda or activities');
    subtasks.push('Arrange catering or refreshments');
    subtasks.push('Follow up and confirm attendance');
  }
  // Shopping/purchase breakdown
  else if (lowerText.includes('buy') || lowerText.includes('purchase') || lowerText.includes('shop')) {
    subtasks.push('Research options and compare prices');
    subtasks.push('Check reviews and ratings');
    subtasks.push('Set budget');
    subtasks.push('Make purchase decision');
    subtasks.push('Complete transaction');
  }
  // Birthday/Party planning breakdown
  else if (lowerText.includes('birthday') || lowerText.includes('party') || lowerText.includes('celebration')) {
    subtasks.push('Create guest list');
    subtasks.push('Send invitations (digital or physical)');
    subtasks.push('Book venue or prepare location');
    subtasks.push('Order or bake cake');
    subtasks.push('Buy decorations and party supplies');
    subtasks.push('Plan food, drinks, and catering');
    subtasks.push('Buy birthday gift');
    subtasks.push('Arrange entertainment or activities');
    subtasks.push('Set up music playlist');
  }
  // Travel/Tour planning breakdown
  else if (lowerText.includes('travel') || lowerText.includes('trip') || lowerText.includes('tour') || lowerText.includes('vacation')) {
    subtasks.push('Research destination and attractions');
    subtasks.push('Book flights or transportation');
    subtasks.push('Reserve hotel or accommodation');
    subtasks.push('Create detailed itinerary');
    subtasks.push('Check passport and visa requirements');
    subtasks.push('Get travel insurance');
    subtasks.push('Exchange currency if needed');
    subtasks.push('Pack luggage and essentials');
    subtasks.push('Arrange airport/station transportation');
    subtasks.push('Download offline maps and guides');
  }
  // Restaurant/Dining planning breakdown
  else if (lowerText.includes('lunch') || lowerText.includes('dinner') || lowerText.includes('restaurant') || lowerText.includes('cafe')) {
    subtasks.push('Choose restaurant or cuisine type');
    subtasks.push('Check reviews and menu online');
    subtasks.push('Make reservation');
    subtasks.push('Confirm date, time, and guests');
    subtasks.push('Plan transportation to venue');
    subtasks.push('Check dress code if applicable');
    subtasks.push('Note dietary restrictions');
  }
  // Home cleaning/organizing breakdown
  else if (lowerText.includes('clean') || lowerText.includes('organize') || lowerText.includes('home') || lowerText.includes('house')) {
    subtasks.push('Declutter and sort items');
    subtasks.push('Deep clean surfaces and floors');
    subtasks.push('Organize storage spaces');
    subtasks.push('Dispose of or donate unwanted items');
    subtasks.push('Restock cleaning supplies');
    subtasks.push('Vacuum and mop all rooms');
  }
  // Wedding planning breakdown
  else if (lowerText.includes('wedding')) {
    subtasks.push('Set wedding date and budget');
    subtasks.push('Book venue for ceremony and reception');
    subtasks.push('Create guest list');
    subtasks.push('Send save-the-dates and invitations');
    subtasks.push('Book photographer and videographer');
    subtasks.push('Choose catering and finalize menu');
    subtasks.push('Select wedding attire and accessories');
    subtasks.push('Arrange flowers and decorations');
    subtasks.push('Book DJ or band');
    subtasks.push('Plan honeymoon');
  }
  // Moving/Relocation breakdown
  else if (lowerText.includes('move') || lowerText.includes('relocate') || lowerText.includes('moving')) {
    subtasks.push('Find new place and sign lease');
    subtasks.push('Hire moving company or rent truck');
    subtasks.push('Pack belongings room by room');
    subtasks.push('Label all boxes clearly');
    subtasks.push('Update address with post office');
    subtasks.push('Transfer utilities and internet');
    subtasks.push('Clean old place thoroughly');
    subtasks.push('Do final walkthrough');
  }
  // Job search/Interview breakdown
  else if (lowerText.includes('job') || lowerText.includes('interview') || lowerText.includes('career')) {
    subtasks.push('Update resume and cover letter');
    subtasks.push('Search and apply for positions');
    subtasks.push('Prepare for interviews (STAR method)');
    subtasks.push('Research companies thoroughly');
    subtasks.push('Prepare questions to ask interviewer');
    subtasks.push('Follow up on applications');
    subtasks.push('Negotiate salary and benefits');
  }
  // Fitness/Workout plan breakdown
  else if (lowerText.includes('workout') || lowerText.includes('fitness') || lowerText.includes('gym')) {
    subtasks.push('Set fitness goals (specific and measurable)');
    subtasks.push('Create weekly workout schedule');
    subtasks.push('Choose exercises for each day');
    subtasks.push('Plan nutrition and meal prep');
    subtasks.push('Track progress and measurements');
    subtasks.push('Stay hydrated and rest adequately');
  }
  // Study/Exam preparation breakdown
  else if (lowerText.includes('study') || lowerText.includes('exam') || lowerText.includes('test')) {
    subtasks.push('Review syllabus and topics');
    subtasks.push('Create study schedule');
    subtasks.push('Gather notes and materials');
    subtasks.push('Practice with past papers');
    subtasks.push('Join study group if helpful');
    subtasks.push('Take breaks and stay healthy');
    subtasks.push('Review difficult topics');
  }
  // Car maintenance breakdown
  else if (lowerText.includes('car') && (lowerText.includes('service') || lowerText.includes('maintenance'))) {
    subtasks.push('Check oil and fluid levels');
    subtasks.push('Inspect tire pressure and tread');
    subtasks.push('Schedule service appointment');
    subtasks.push('Check brakes and lights');
    subtasks.push('Clean interior and exterior');
    subtasks.push('Review maintenance records');
  }
  // Generic task breakdown
  else {
    subtasks.push('Research and gather information');
    subtasks.push('Plan approach and steps');
    subtasks.push('Gather necessary resources');
    subtasks.push('Execute main task');
    subtasks.push('Review and verify completion');
  }
  
  return subtasks;
};

// Generate smart due date suggestions
export const suggestDueDate = (taskText, priority) => {
  const now = new Date();
  const lowerText = taskText.toLowerCase();
  
  // Check for time-related keywords
  if (lowerText.includes('today') || lowerText.includes('asap')) {
    return now.toISOString().split('T')[0];
  }
  
  if (lowerText.includes('tomorrow')) {
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  }
  
  if (lowerText.includes('next week')) {
    const nextWeek = new Date(now);
    nextWeek.setDate(nextWeek.getDate() + 7);
    return nextWeek.toISOString().split('T')[0];
  }
  
  // Priority-based suggestions
  if (priority === 'high') {
    const threeDays = new Date(now);
    threeDays.setDate(threeDays.getDate() + 3);
    return threeDays.toISOString().split('T')[0];
  }
  
  if (priority === 'medium') {
    const oneWeek = new Date(now);
    oneWeek.setDate(oneWeek.getDate() + 7);
    return oneWeek.toISOString().split('T')[0];
  }
  
  // Low priority - 2 weeks
  const twoWeeks = new Date(now);
  twoWeeks.setDate(twoWeeks.getDate() + 14);
  return twoWeeks.toISOString().split('T')[0];
};
