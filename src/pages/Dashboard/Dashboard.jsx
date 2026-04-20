import { motion } from 'framer-motion';
import { MdTask, MdCheckCircle, MdPending, MdSchedule, MdWarning } from 'react-icons/md';
import { useProgress } from '../../hooks/useProgress';
import { useRevision } from '../../hooks/useRevision';
import { useStudyContext } from '../../context/StudyContext';
import { SubjectProgressChart, CompletionDonut, WeeklyProductivityChart } from '../../components/ProgressChart/ProgressChart';
import RevisionList from '../../components/RevisionList/RevisionList';
import { getStatusColor, formatDateShort } from '../../utils/helpers';
import './Dashboard.css';

const statVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4 },
  }),
};

function Dashboard() {
  const { overallStats } = useProgress();
  const { upcomingRevisions, markComplete, deleteRevision } = useRevision();
  const { tasks } = useStudyContext();

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.deadline || 0) - new Date(a.deadline || 0))
    .slice(0, 6);

  const stats = [
    { label: 'Total Tasks', value: overallStats.total, icon: <MdTask />, color: '#6366f1', bg: 'rgba(99,102,241,0.12)' },
    { label: 'Completed', value: overallStats.completed, icon: <MdCheckCircle />, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
    { label: 'Pending', value: overallStats.pending, icon: <MdPending />, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
    { label: 'Revision', value: overallStats.revision, icon: <MdSchedule />, color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>📊 Dashboard</h1>
      </div>

      {/* Stat Cards */}
      <div className="dashboard-stats">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="stat-card glass-card"
            custom={i}
            variants={statVariants}
            initial="initial"
            animate="animate"
          >
            <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="dashboard-charts">
        <SubjectProgressChart />
        <CompletionDonut />
      </div>

      <div className="dashboard-charts" style={{ marginBottom: 28 }}>
        <WeeklyProductivityChart />
      </div>

      {/* Bottom Section */}
      <div className="dashboard-bottom">
        {/* Upcoming Revisions */}
        <div className="dashboard-section glass-card">
          <h3>📅 Upcoming Revisions</h3>
          <RevisionList
            revisions={upcomingRevisions}
            onComplete={markComplete}
            onDelete={deleteRevision}
            limit={5}
          />
        </div>

        {/* Recent Tasks */}
        <div className="dashboard-section glass-card">
          <h3>📝 Recent Tasks</h3>
          <div className="recent-tasks-list">
            {recentTasks.length === 0 ? (
              <div className="empty-state">
                <p>No tasks yet</p>
              </div>
            ) : (
              recentTasks.map(task => (
                <div key={task.id} className="recent-task-item">
                  <div
                    className="task-status-dot"
                    style={{ background: getStatusColor(task.status) }}
                  />
                  <span className="task-name">{task.title}</span>
                  {task.deadline && (
                    <span className="task-deadline">{formatDateShort(task.deadline)}</span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
