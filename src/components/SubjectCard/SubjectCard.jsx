import { motion } from 'framer-motion';
import { MdEdit, MdDelete, MdTopic } from 'react-icons/md';
import { useSubjects } from '../../hooks/useSubjects';
import './SubjectCard.css';

function SubjectCard({ subject, onEdit, onClick, index = 0 }) {
  const { getTopicsForSubject, getSubjectProgress, deleteSubject } = useSubjects();
  const topics = getTopicsForSubject(subject.id);
  const progress = getSubjectProgress(subject.id);

  return (
    <motion.div
      className="subject-card glass-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      onClick={() => onClick?.(subject)}
      layout
    >
      <div className="subject-card-color" style={{ background: subject.color }} />
      <div className="subject-card-body">
        <div className="subject-card-header">
          <h3>{subject.name}</h3>
          <div className="subject-card-actions">
            <button
              onClick={(e) => { e.stopPropagation(); onEdit?.(subject); }}
              aria-label="Edit subject"
            >
              <MdEdit />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); deleteSubject(subject.id); }}
              aria-label="Delete subject"
            >
              <MdDelete />
            </button>
          </div>
        </div>

        {subject.description && (
          <p className="subject-card-desc">{subject.description}</p>
        )}

        <div className="subject-card-stats">
          <span><MdTopic /> {topics.length} topics</span>
          <span>{topics.filter(t => t.status === 'Completed').length} completed</span>
        </div>

        <div className="subject-progress-bar">
          <div
            className="subject-progress-fill"
            style={{ width: `${progress}%`, background: subject.color }}
          />
        </div>
        <div className="subject-progress-label">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}

export default SubjectCard;
