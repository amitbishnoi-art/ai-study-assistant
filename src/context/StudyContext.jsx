import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loadFromStorage, saveToStorage, generateId, getRevisionDate } from '../utils/helpers';

const StudyContext = createContext(null);

// Seed data for first-time users
const seedSubjects = [
  { id: 'sub1', name: 'Data Structures', description: 'Fundamental data structures for programming', color: '#6366f1' },
  { id: 'sub2', name: 'Algorithms', description: 'Algorithm design and analysis', color: '#8b5cf6' },
  { id: 'sub3', name: 'Mathematics', description: 'Discrete math and calculus', color: '#06b6d4' },
  { id: 'sub4', name: 'Physics', description: 'Classical mechanics and thermodynamics', color: '#f97316' },
];

const seedTopics = [
  { id: 'top1', subjectId: 'sub1', name: 'Binary Trees', difficulty: 'Medium', status: 'Completed', notes: 'Traversal methods: inorder, preorder, postorder' },
  { id: 'top2', subjectId: 'sub1', name: 'Hash Tables', difficulty: 'Easy', status: 'In Progress', notes: 'Collision resolution strategies' },
  { id: 'top3', subjectId: 'sub1', name: 'Graphs', difficulty: 'Hard', status: 'Not Started', notes: '' },
  { id: 'top4', subjectId: 'sub2', name: 'Dynamic Programming', difficulty: 'Hard', status: 'In Progress', notes: 'Memoization vs tabulation' },
  { id: 'top5', subjectId: 'sub2', name: 'Graph Algorithms', difficulty: 'Hard', status: 'Not Started', notes: 'BFS, DFS, Dijkstra' },
  { id: 'top6', subjectId: 'sub2', name: 'Sorting', difficulty: 'Medium', status: 'Completed', notes: 'Quick sort, merge sort, heap sort' },
  { id: 'top7', subjectId: 'sub3', name: 'Linear Algebra', difficulty: 'Medium', status: 'In Progress', notes: 'Matrices, eigenvalues' },
  { id: 'top8', subjectId: 'sub3', name: 'Probability', difficulty: 'Easy', status: 'Completed', notes: 'Bayes theorem, distributions' },
  { id: 'top9', subjectId: 'sub4', name: 'Kinematics', difficulty: 'Medium', status: 'Completed', notes: 'Motion equations' },
  { id: 'top10', subjectId: 'sub4', name: 'Thermodynamics', difficulty: 'Hard', status: 'Not Started', notes: '' },
];

const seedTasks = [
  { id: 'task1', title: 'Solve 10 Binary Tree problems', subject: 'sub1', topic: 'top1', deadline: new Date(Date.now() + 2 * 86400000).toISOString(), priority: 'High', status: 'Pending' },
  { id: 'task2', title: 'Revise Graph Algorithms', subject: 'sub2', topic: 'top5', deadline: new Date(Date.now() + 5 * 86400000).toISOString(), priority: 'Medium', status: 'Pending' },
  { id: 'task3', title: 'Complete sorting practice set', subject: 'sub2', topic: 'top6', deadline: new Date(Date.now() - 1 * 86400000).toISOString(), priority: 'High', status: 'Completed', completedAt: new Date(Date.now() - 1 * 86400000).toISOString() },
  { id: 'task4', title: 'Read probability chapter', subject: 'sub3', topic: 'top8', deadline: new Date(Date.now() + 1 * 86400000).toISOString(), priority: 'Low', status: 'Pending' },
  { id: 'task5', title: 'Practice DP problems on LeetCode', subject: 'sub2', topic: 'top4', deadline: new Date(Date.now() + 3 * 86400000).toISOString(), priority: 'High', status: 'Pending' },
  { id: 'task6', title: 'Revise Kinematics formulas', subject: 'sub4', topic: 'top9', deadline: new Date(Date.now() + 4 * 86400000).toISOString(), priority: 'Medium', status: 'Revision' },
];

const seedRevisions = [
  { id: 'rev1', topicId: 'top1', topicName: 'Binary Trees', subjectId: 'sub1', subjectName: 'Data Structures', date: new Date(Date.now() + 1 * 86400000).toISOString(), completed: false },
  { id: 'rev2', topicId: 'top6', topicName: 'Sorting', subjectId: 'sub2', subjectName: 'Algorithms', date: new Date(Date.now() + 2 * 86400000).toISOString(), completed: false },
  { id: 'rev3', topicId: 'top8', topicName: 'Probability', subjectId: 'sub3', subjectName: 'Mathematics', date: new Date(Date.now() + 3 * 86400000).toISOString(), completed: false },
];

export function StudyProvider({ children }) {
  const [subjects, setSubjects] = useState(() => loadFromStorage('study_subjects', seedSubjects));
  const [topics, setTopics] = useState(() => loadFromStorage('study_topics', seedTopics));
  const [tasks, setTasks] = useState(() => loadFromStorage('study_tasks', seedTasks));
  const [revisions, setRevisions] = useState(() => loadFromStorage('study_revisions', seedRevisions));

  // Persist to localStorage on changes
  useEffect(() => { saveToStorage('study_subjects', subjects); }, [subjects]);
  useEffect(() => { saveToStorage('study_topics', topics); }, [topics]);
  useEffect(() => { saveToStorage('study_tasks', tasks); }, [tasks]);
  useEffect(() => { saveToStorage('study_revisions', revisions); }, [revisions]);

  // Subject CRUD
  const addSubject = useCallback((subject) => {
    const newSubject = { ...subject, id: generateId() };
    setSubjects(prev => [...prev, newSubject]);
    return newSubject;
  }, []);

  const updateSubject = useCallback((id, updates) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  const deleteSubject = useCallback((id) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
    setTopics(prev => prev.filter(t => t.subjectId !== id));
    setTasks(prev => prev.filter(t => t.subject !== id));
    setRevisions(prev => prev.filter(r => r.subjectId !== id));
  }, []);

  // Topic CRUD
  const addTopic = useCallback((topic) => {
    const newTopic = { ...topic, id: generateId() };
    setTopics(prev => [...prev, newTopic]);
    return newTopic;
  }, []);

  const updateTopic = useCallback((id, updates) => {
    setTopics(prev => {
      const updated = prev.map(t => t.id === id ? { ...t, ...updates } : t);
      // Auto-schedule revision when topic is completed
      if (updates.status === 'Completed') {
        const topic = updated.find(t => t.id === id);
        if (topic) {
          const subject = subjects.find(s => s.id === topic.subjectId);
          const revisionDate = getRevisionDate(new Date());
          const existingRevision = revisions.find(r => r.topicId === id && !r.completed);
          if (!existingRevision) {
            setRevisions(prev => [...prev, {
              id: generateId(),
              topicId: id,
              topicName: topic.name,
              subjectId: topic.subjectId,
              subjectName: subject?.name || '',
              date: revisionDate.toISOString(),
              completed: false,
            }]);
          }
        }
      }
      return updated;
    });
  }, [subjects, revisions]);

  const deleteTopic = useCallback((id) => {
    setTopics(prev => prev.filter(t => t.id !== id));
    setRevisions(prev => prev.filter(r => r.topicId !== id));
  }, []);

  // Task CRUD
  const addTask = useCallback((task) => {
    const newTask = { ...task, id: generateId() };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const updated = { ...t, ...updates };
        if (updates.status === 'Completed' && t.status !== 'Completed') {
          updated.completedAt = new Date().toISOString();
        }
        return updated;
      }
      return t;
    }));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  // Revision CRUD
  const addRevision = useCallback((revision) => {
    const newRevision = { ...revision, id: generateId() };
    setRevisions(prev => [...prev, newRevision]);
    return newRevision;
  }, []);

  const updateRevision = useCallback((id, updates) => {
    setRevisions(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
  }, []);

  const deleteRevision = useCallback((id) => {
    setRevisions(prev => prev.filter(r => r.id !== id));
  }, []);

  const value = {
    subjects, topics, tasks, revisions,
    addSubject, updateSubject, deleteSubject,
    addTopic, updateTopic, deleteTopic,
    addTask, updateTask, deleteTask,
    addRevision, updateRevision, deleteRevision,
  };

  return (
    <StudyContext.Provider value={value}>
      {children}
    </StudyContext.Provider>
  );
}

export function useStudyContext() {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useStudyContext must be used within a StudyProvider');
  }
  return context;
}

export default StudyContext;
