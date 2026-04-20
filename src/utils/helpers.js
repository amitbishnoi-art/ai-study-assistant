import { format, isPast, differenceInDays, startOfDay, addDays } from 'date-fns';

// Generate a unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};

// Format date for display
export const formatDate = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMM dd, yyyy');
};

// Format date short
export const formatDateShort = (date) => {
  if (!date) return '';
  return format(new Date(date), 'MMM dd');
};

// Check if a date is overdue
export const isOverdue = (deadline) => {
  if (!deadline) return false;
  return isPast(startOfDay(new Date(deadline))) && 
         new Date(deadline).toDateString() !== new Date().toDateString();
};

// Get days until a date
export const getDaysUntil = (date) => {
  if (!date) return null;
  return differenceInDays(startOfDay(new Date(date)), startOfDay(new Date()));
};

// Get revision date (3 days after completion)
export const getRevisionDate = (completionDate) => {
  return addDays(new Date(completionDate), 3);
};

// Status color mapping
export const getStatusColor = (status) => {
  const colors = {
    'Not Started': '#6b7280',
    'In Progress': '#f59e0b',
    'Completed': '#10b981',
    'Needs Revision': '#ef4444',
    'Pending': '#f59e0b',
    'Overdue': '#ef4444',
  };
  return colors[status] || '#6b7280';
};

// Priority color mapping
export const getPriorityColor = (priority) => {
  const colors = {
    'Low': '#10b981',
    'Medium': '#f59e0b',
    'High': '#ef4444',
  };
  return colors[priority] || '#6b7280';
};

// Difficulty color mapping
export const getDifficultyColor = (difficulty) => {
  const colors = {
    'Easy': '#10b981',
    'Medium': '#f59e0b',
    'Hard': '#ef4444',
  };
  return colors[difficulty] || '#6b7280';
};

// Subject color presets
export const subjectColors = [
  '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
  '#ec4899', '#f43f5e', '#ef4444', '#f97316',
  '#f59e0b', '#eab308', '#84cc16', '#22c55e',
  '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
  '#3b82f6', '#6366f1',
];

// Search filter — match text across multiple fields
export const searchFilter = (items, query, fields) => {
  if (!query || !query.trim()) return items;
  const lower = query.toLowerCase().trim();
  return items.filter(item =>
    fields.some(field => {
      const value = item[field];
      return value && value.toString().toLowerCase().includes(lower);
    })
  );
};

// LocalStorage helpers
export const loadFromStorage = (key, defaultValue) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
};
