import { motion } from 'framer-motion';
import { MdCheckCircle, MdDelete } from 'react-icons/md';
import { format } from 'date-fns';
import { getDaysUntil } from '../../utils/helpers';
import './RevisionList.css';

function RevisionList({ revisions, onComplete, onDelete, limit }) {
  const displayRevisions = limit ? revisions.slice(0, limit) : revisions;

  if (displayRevisions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📅</div>
        <h3>No upcoming revisions</h3>
        <p>Complete topics to auto-schedule revision sessions</p>
      </div>
    );
  }

  return (
    <div className="revision-list">
      {displayRevisions.map((rev, index) => {
        const daysUntil = getDaysUntil(rev.date);
        return (
          <motion.div
            key={rev.id}
            className={`revision-item ${rev.completed ? 'completed' : ''}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="revision-date-badge">
              <span className="day">{format(new Date(rev.date), 'dd')}</span>
              <span className="month">{format(new Date(rev.date), 'MMM')}</span>
            </div>

            <div className="revision-info">
              <div className="topic-name">{rev.topicName}</div>
              <div className="subject-name">
                {rev.subjectName}
                {daysUntil !== null && (
                  <span>
                    {' · '}
                    {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : daysUntil < 0 ? `${Math.abs(daysUntil)}d overdue` : `in ${daysUntil} days`}
                  </span>
                )}
              </div>
            </div>

            <div className="revision-actions">
              {!rev.completed && (
                <button className="complete-btn" onClick={() => onComplete?.(rev.id)} aria-label="Mark revision complete">
                  <MdCheckCircle />
                </button>
              )}
              <button onClick={() => onDelete?.(rev.id)} aria-label="Delete revision">
                <MdDelete />
              </button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default RevisionList;
