import { useMemo, useCallback } from 'react';
import { useStudyContext } from '../context/StudyContext';

export function useSubjects() {
  const { subjects, topics, addSubject, updateSubject, deleteSubject, addTopic, updateTopic, deleteTopic } = useStudyContext();

  const getSubjectById = useCallback((id) => {
    return subjects.find(s => s.id === id);
  }, [subjects]);

  const getTopicsForSubject = useCallback((subjectId) => {
    return topics.filter(t => t.subjectId === subjectId);
  }, [topics]);

  const getSubjectProgress = useCallback((subjectId) => {
    const subjectTopics = topics.filter(t => t.subjectId === subjectId);
    if (subjectTopics.length === 0) return 0;
    const completed = subjectTopics.filter(t => t.status === 'Completed').length;
    return Math.round((completed / subjectTopics.length) * 100);
  }, [topics]);

  const getSubjectName = useCallback((id) => {
    const subject = subjects.find(s => s.id === id);
    return subject?.name || 'Unknown';
  }, [subjects]);

  const getTopicName = useCallback((id) => {
    const topic = topics.find(t => t.id === id);
    return topic?.name || 'Unknown';
  }, [topics]);

  return {
    subjects,
    topics,
    addSubject,
    updateSubject,
    deleteSubject,
    addTopic,
    updateTopic,
    deleteTopic,
    getSubjectById,
    getTopicsForSubject,
    getSubjectProgress,
    getSubjectName,
    getTopicName,
  };
}

export default useSubjects;
