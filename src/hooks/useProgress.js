import { useMemo } from 'react';
import { useStudyContext } from '../context/StudyContext';
import { startOfDay, subDays, format } from 'date-fns';

export function useProgress() {
  const { tasks, topics, subjects } = useStudyContext();

  const overallStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const revision = tasks.filter(t => t.status === 'Revision').length;
    const overdue = tasks.filter(t => t.status !== 'Completed' && t.deadline && new Date(t.deadline) < new Date()).length;
    return { total, completed, pending, revision, overdue };
  }, [tasks]);

  const subjectProgress = useMemo(() => {
    return subjects.map(subject => {
      const subjectTopics = topics.filter(t => t.subjectId === subject.id);
      const total = subjectTopics.length;
      const completed = subjectTopics.filter(t => t.status === 'Completed').length;
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      return {
        name: subject.name,
        color: subject.color,
        total,
        completed,
        percentage,
      };
    });
  }, [subjects, topics]);

  const completionPercentage = useMemo(() => {
    if (tasks.length === 0) return 0;
    return Math.round((tasks.filter(t => t.status === 'Completed').length / tasks.length) * 100);
  }, [tasks]);

  const weeklyProductivity = useMemo(() => {
    const today = startOfDay(new Date());
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const day = subDays(today, i);
      const dayStr = format(day, 'yyyy-MM-dd');
      const label = format(day, 'EEE');
      const count = tasks.filter(t => {
        if (!t.completedAt) return false;
        return format(new Date(t.completedAt), 'yyyy-MM-dd') === dayStr;
      }).length;
      days.push({ day: label, tasks: count });
    }
    return days;
  }, [tasks]);

  return {
    overallStats,
    subjectProgress,
    completionPercentage,
    weeklyProductivity,
  };
}

export default useProgress;
