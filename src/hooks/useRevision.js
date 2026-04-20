import { useMemo, useCallback } from 'react';
import { useStudyContext } from '../context/StudyContext';

export function useRevision() {
  const { revisions, addRevision, updateRevision, deleteRevision } = useStudyContext();

  const upcomingRevisions = useMemo(() => {
    return revisions
      .filter(r => !r.completed)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [revisions]);

  const completedRevisions = useMemo(() => {
    return revisions.filter(r => r.completed);
  }, [revisions]);

  const getRevisionsForDate = useCallback((date) => {
    const dateStr = new Date(date).toDateString();
    return revisions.filter(r => new Date(r.date).toDateString() === dateStr);
  }, [revisions]);

  const revisionDates = useMemo(() => {
    return revisions
      .filter(r => !r.completed)
      .map(r => new Date(r.date));
  }, [revisions]);

  const markComplete = useCallback((id) => {
    updateRevision(id, { completed: true });
  }, [updateRevision]);

  return {
    revisions,
    upcomingRevisions,
    completedRevisions,
    revisionDates,
    addRevision,
    updateRevision,
    deleteRevision,
    getRevisionsForDate,
    markComplete,
  };
}

export default useRevision;
