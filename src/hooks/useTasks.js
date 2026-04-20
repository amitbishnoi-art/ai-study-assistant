import { useMemo, useCallback } from 'react';
import { useStudyContext } from '../context/StudyContext';
import { isOverdue } from '../utils/helpers';

export function useTasks() {
  const { tasks, addTask, updateTask, deleteTask, subjects } = useStudyContext();

  const getTasksByTab = useCallback((tab) => {
    switch (tab) {
      case 'All':
        return tasks;
      case 'Pending':
        return tasks.filter(t => t.status === 'Pending');
      case 'Completed':
        return tasks.filter(t => t.status === 'Completed');
      case 'Overdue':
        return tasks.filter(t => t.status !== 'Completed' && isOverdue(t.deadline));
      case 'Revision':
        return tasks.filter(t => t.status === 'Revision');
      default:
        return tasks;
    }
  }, [tasks]);

  const getFilteredTasks = useCallback((taskList, filters) => {
    let filtered = [...taskList];

    if (filters.subject) {
      filtered = filtered.filter(t => t.subject === filters.subject);
    }
    if (filters.priority) {
      filtered = filtered.filter(t => t.priority === filters.priority);
    }
    if (filters.status) {
      filtered = filtered.filter(t => t.status === filters.status);
    }
    if (filters.search) {
      const lower = filters.search.toLowerCase();
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(lower)
      );
    }

    return filtered;
  }, []);

  const getSortedTasks = useCallback((taskList, sortKey) => {
    const sorted = [...taskList];
    switch (sortKey) {
      case 'deadline':
        return sorted.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
      case 'priority': {
        const order = { 'High': 0, 'Medium': 1, 'Low': 2 };
        return sorted.sort((a, b) => (order[a.priority] ?? 3) - (order[b.priority] ?? 3));
      }
      case 'subject':
        return sorted.sort((a, b) => {
          const nameA = subjects.find(s => s.id === a.subject)?.name || '';
          const nameB = subjects.find(s => s.id === b.subject)?.name || '';
          return nameA.localeCompare(nameB);
        });
      default:
        return sorted;
    }
  }, [subjects]);

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    getTasksByTab,
    getFilteredTasks,
    getSortedTasks,
  };
}

export default useTasks;
