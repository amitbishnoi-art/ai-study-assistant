import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion, AnimatePresence } from 'framer-motion';
import { MdAdd, MdArrowBack, MdEdit, MdDelete } from 'react-icons/md';
import { toast } from 'react-toastify';
import { useSubjects } from '../../hooks/useSubjects';
import SubjectCard from '../../components/SubjectCard/SubjectCard';
import Modal from '../../components/Modal/Modal';
import { subjectColors, getStatusColor, getDifficultyColor } from '../../utils/helpers';
import './Subjects.css';

const subjectSchema = yup.object({
  name: yup.string().required('Subject name is required').min(2),
  description: yup.string(),
});

const topicSchema = yup.object({
  name: yup.string().required('Topic name is required').min(2),
  difficulty: yup.string().required('Difficulty is required'),
  status: yup.string().required('Status is required'),
  notes: yup.string(),
});

function Subjects() {
  const { subjects, addSubject, updateSubject, addTopic, updateTopic, deleteTopic, getTopicsForSubject } = useSubjects();
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [subjectModalOpen, setSubjectModalOpen] = useState(false);
  const [topicModalOpen, setTopicModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [editingTopic, setEditingTopic] = useState(null);
  const [selectedColor, setSelectedColor] = useState(subjectColors[0]);

  const { register: regSubject, handleSubmit: handleSubjectSubmit, reset: resetSubject, formState: { errors: subjectErrors }, setValue: setSubjectValue } = useForm({
    resolver: yupResolver(subjectSchema),
  });

  const { register: regTopic, handleSubmit: handleTopicSubmit, reset: resetTopic, formState: { errors: topicErrors }, setValue: setTopicValue } = useForm({
    resolver: yupResolver(topicSchema),
  });

  // Subject handlers
  const openAddSubject = () => {
    setEditingSubject(null);
    resetSubject({ name: '', description: '' });
    setSelectedColor(subjectColors[0]);
    setSubjectModalOpen(true);
  };

  const openEditSubject = (subject) => {
    setEditingSubject(subject);
    resetSubject({ name: subject.name, description: subject.description || '' });
    setSelectedColor(subject.color);
    setSubjectModalOpen(true);
  };

  const onSubjectSubmit = (data) => {
    if (editingSubject) {
      updateSubject(editingSubject.id, { ...data, color: selectedColor });
      toast.success('Subject updated!');
    } else {
      addSubject({ ...data, color: selectedColor });
      toast.success('Subject added!');
    }
    setSubjectModalOpen(false);
  };

  // Topic handlers
  const openAddTopic = () => {
    setEditingTopic(null);
    resetTopic({ name: '', difficulty: 'Medium', status: 'Not Started', notes: '' });
    setTopicModalOpen(true);
  };

  const openEditTopic = (topic) => {
    setEditingTopic(topic);
    resetTopic({
      name: topic.name,
      difficulty: topic.difficulty,
      status: topic.status,
      notes: topic.notes || '',
    });
    setTopicModalOpen(true);
  };

  const onTopicSubmit = (data) => {
    if (editingTopic) {
      updateTopic(editingTopic.id, data);
      toast.success('Topic updated!');
    } else {
      addTopic({ ...data, subjectId: selectedSubject.id });
      toast.success('Topic added!');
    }
    setTopicModalOpen(false);
  };

  const topics = selectedSubject ? getTopicsForSubject(selectedSubject.id) : [];

  return (
    <div>
      <div className="page-header">
        <h1>📚 Subjects</h1>
        {!selectedSubject && (
          <div className="page-header-actions">
            <button className="btn btn-primary" onClick={openAddSubject} id="add-subject-btn">
              <MdAdd /> Add Subject
            </button>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!selectedSubject ? (
          <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {subjects.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📚</div>
                <h3>No subjects yet</h3>
                <p>Add your first subject to start organizing your study plan</p>
                <button className="btn btn-primary" onClick={openAddSubject}>
                  <MdAdd /> Add Subject
                </button>
              </div>
            ) : (
              <div className="subjects-grid">
                {subjects.map((subject, i) => (
                  <SubjectCard
                    key={subject.id}
                    subject={subject}
                    index={i}
                    onEdit={openEditSubject}
                    onClick={setSelectedSubject}
                  />
                ))}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div key="detail" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <button className="back-btn" onClick={() => setSelectedSubject(null)}>
              <MdArrowBack /> Back to Subjects
            </button>

            <div className="topic-panel">
              <div className="topic-panel-header">
                <h2>
                  <span className="color-dot" style={{ background: selectedSubject.color }} />
                  {selectedSubject.name} — Topics
                </h2>
                <button className="btn btn-primary btn-sm" onClick={openAddTopic} id="add-topic-btn">
                  <MdAdd /> Add Topic
                </button>
              </div>

              {topics.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📝</div>
                  <h3>No topics yet</h3>
                  <p>Add topics to track your learning progress</p>
                </div>
              ) : (
                <div className="topics-list">
                  {topics.map((topic, i) => (
                    <motion.div
                      key={topic.id}
                      className="topic-item"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <div className="topic-name">{topic.name}</div>
                      <div className="topic-meta">
                        <span className="badge" style={{
                          background: `${getDifficultyColor(topic.difficulty)}20`,
                          color: getDifficultyColor(topic.difficulty),
                        }}>
                          {topic.difficulty}
                        </span>
                        <span className="badge" style={{
                          background: `${getStatusColor(topic.status)}20`,
                          color: getStatusColor(topic.status),
                        }}>
                          {topic.status}
                        </span>
                      </div>
                      <div className="topic-actions">
                        <button onClick={() => openEditTopic(topic)} aria-label="Edit topic">
                          <MdEdit />
                        </button>
                        <button onClick={() => { deleteTopic(topic.id); toast.info('Topic deleted'); }} aria-label="Delete topic">
                          <MdDelete />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subject Modal */}
      <Modal
        isOpen={subjectModalOpen}
        onClose={() => setSubjectModalOpen(false)}
        title={editingSubject ? 'Edit Subject' : 'Add Subject'}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setSubjectModalOpen(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubjectSubmit(onSubjectSubmit)}>
              {editingSubject ? 'Update' : 'Add'}
            </button>
          </>
        }
      >
        <div className="form-group">
          <label className="form-label">Subject Name</label>
          <input className="input" placeholder="e.g. Data Structures" {...regSubject('name')} />
          {subjectErrors.name && <span className="form-error">{subjectErrors.name.message}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea className="textarea" placeholder="Brief description..." {...regSubject('description')} />
        </div>
        <div className="form-group">
          <label className="form-label">Color</label>
          <div className="color-options">
            {subjectColors.map(color => (
              <button
                key={color}
                type="button"
                className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                style={{ background: color }}
                onClick={() => setSelectedColor(color)}
                aria-label={`Select color ${color}`}
              />
            ))}
          </div>
        </div>
      </Modal>

      {/* Topic Modal */}
      <Modal
        isOpen={topicModalOpen}
        onClose={() => setTopicModalOpen(false)}
        title={editingTopic ? 'Edit Topic' : 'Add Topic'}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setTopicModalOpen(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleTopicSubmit(onTopicSubmit)}>
              {editingTopic ? 'Update' : 'Add'}
            </button>
          </>
        }
      >
        <div className="form-group">
          <label className="form-label">Topic Name</label>
          <input className="input" placeholder="e.g. Binary Trees" {...regTopic('name')} />
          {topicErrors.name && <span className="form-error">{topicErrors.name.message}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Difficulty</label>
          <select className="select" {...regTopic('difficulty')}>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="select" {...regTopic('status')}>
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Needs Revision">Needs Revision</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Notes</label>
          <textarea className="textarea" placeholder="Any notes..." {...regTopic('notes')} />
        </div>
      </Modal>
    </div>
  );
}

export default Subjects;
