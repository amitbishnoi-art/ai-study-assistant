import { motion } from 'framer-motion';
import { MdEdit, MdDelete, MdCalendarToday } from 'react-icons/md';
import { useSubjects } from '../../hooks/useSubjects';
import { formatDateShort, getPriorityColor, isOverdue } from '../../utils/helpers';
import './TaskCard.css';

function TaskCard({ task, onEdit, onToggle, onDelete, index = 0 }) {
  const { getSubjectName, getTopicName } = useSubjects();
  const isCompleted = task.status === 'Completed';
  const overdue = !isCompleted && isOverdue(task.deadline);

  return (
    <motion.div
      className="task-card glass-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25, delay: index * 0.03 }}
      layout
    >
      <div className="task-card-checkbox">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggle?.(task.id, isCompleted ? 'Pending' : 'Completed')}
          aria-label={`Mark ${task.title} as ${isCompleted ? 'pending' : 'completed'}`}
        />
      </div>

      <div className="task-card-content">
        <div className={`task-card-title ${isCompleted ? 'completed' : ''}`}>
          {task.title}
        </div>
        <div className="task-card-meta">
          <span className="badge badge-info" style={{ background: `rgba(99, 102, 241, 0.12)`, color: '#818cf8' }}>
            {getSubjectName(task.subject)}
          </span>
          <span className="badge badge-neutral">
            <span className="priority-dot" style={{ background: getPriorityColor(task.priority) }} />
            {task.priority}
          </span>
          {task.deadline && (
            <span className={`badge ${overdue ? 'badge-danger' : 'badge-neutral'}`}>
              <MdCalendarToday style={{ fontSize: '0.65rem' }} />
              {formatDateShort(task.deadline)}
              {overdue && ' (overdue)'}
            </span>
          )}
        </div>
      </div>

      <div className="task-card-actions">
        <button onClick={() => onEdit?.(task)} aria-label="Edit task">
          <MdEdit />
        </button>
        <button onClick={() => onDelete?.(task.id)} aria-label="Delete task">
          <MdDelete />
        </button>
      </div>
    </motion.div>
  );
}

export default TaskCard;
