import { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { MdAdd } from 'react-icons/md';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { useRevision } from '../../hooks/useRevision';
import { useSubjects } from '../../hooks/useSubjects';
import RevisionList from '../../components/RevisionList/RevisionList';
import './Revision.css';

function Revision() {
  const { upcomingRevisions, completedRevisions, revisionDates, addRevision, markComplete, deleteRevision, getRevisionsForDate } = useRevision();
  const { subjects, topics } = useSubjects();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [addTopicId, setAddTopicId] = useState('');
  const [addDate, setAddDate] = useState('');

  const selectedDateRevisions = getRevisionsForDate(selectedDate);

  const handleAdd = () => {
    if (!addTopicId || !addDate) {
      toast.error('Please select a topic and date');
      return;
    }
    const topic = topics.find(t => t.id === addTopicId);
    if (!topic) return;
    const subject = subjects.find(s => s.id === topic.subjectId);

    addRevision({
      topicId: topic.id,
      topicName: topic.name,
      subjectId: topic.subjectId,
      subjectName: subject?.name || '',
      date: new Date(addDate).toISOString(),
      completed: false,
    });
    toast.success('Revision scheduled!');
    setAddTopicId('');
    setAddDate('');
  };

  const tileContent = ({ date }) => {
    const hasRevision = revisionDates.some(
      d => d.toDateString() === date.toDateString()
    );
    return hasRevision ? <div className="calendar-dot" /> : null;
  };

  return (
    <div>
      <div className="page-header">
        <h1>🗓️ Revision Planner</h1>
      </div>

      <div className="revision-page-layout">
        {/* Calendar */}
        <div className="revision-calendar-card glass-card">
          <h3>📅 Calendar</h3>
          <Calendar
            value={selectedDate}
            onChange={setSelectedDate}
            tileContent={tileContent}
          />
          {selectedDateRevisions.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 8 }}>
                {format(selectedDate, 'MMM dd, yyyy')}
              </h4>
              <RevisionList
                revisions={selectedDateRevisions}
                onComplete={markComplete}
                onDelete={deleteRevision}
              />
            </div>
          )}
        </div>

        {/* Main */}
        <div className="revision-main">
          {/* Add Revision */}
          <div className="revision-section glass-card">
            <h3>➕ Schedule Revision</h3>
            <div className="revision-add-form">
              <div className="form-group">
                <label className="form-label">Topic</label>
                <select className="select" value={addTopicId} onChange={e => setAddTopicId(e.target.value)}>
                  <option value="">Select Topic</option>
                  {subjects.map(s => (
                    <optgroup key={s.id} label={s.name}>
                      {topics.filter(t => t.subjectId === s.id).map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="input" type="date" value={addDate} onChange={e => setAddDate(e.target.value)} />
              </div>
              <button className="btn btn-primary" onClick={handleAdd} style={{ marginBottom: 0 }}>
                <MdAdd /> Add
              </button>
            </div>
          </div>

          {/* Upcoming */}
          <div className="revision-section glass-card">
            <h3>⏰ Upcoming Revisions ({upcomingRevisions.length})</h3>
            <RevisionList
              revisions={upcomingRevisions}
              onComplete={markComplete}
              onDelete={deleteRevision}
            />
          </div>

          {/* Completed */}
          {completedRevisions.length > 0 && (
            <div className="revision-section glass-card">
              <h3>✅ Completed ({completedRevisions.length})</h3>
              <RevisionList
                revisions={completedRevisions}
                onDelete={deleteRevision}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Revision;
