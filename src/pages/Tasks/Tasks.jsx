import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { AnimatePresence } from 'framer-motion';
import { MdAdd } from 'react-icons/md';
import { toast } from 'react-toastify';
import { useTasks } from '../../hooks/useTasks';
import { useSubjects } from '../../hooks/useSubjects';
import { useDebounce } from '../../hooks/useDebounce';
import TaskCard from '../../components/TaskCard/TaskCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import Modal from '../../components/Modal/Modal';
import './Tasks.css';

const tabs = ['All', 'Pending', 'Completed', 'Overdue', 'Revision'];

const taskSchema = yup.object({
  title: yup.string().required('Task title is required').min(3),
  subject: yup.string().required('Subject is required'),
  topic: yup.string(),
  deadline: yup.string().required('Deadline is required'),
  priority: yup.string().required('Priority is required'),
  status: yup.string(),
});

function Tasks() {
  const { tasks, addTask, updateTask, deleteTask, getTasksByTab, getFilteredTasks, getSortedTasks } = useTasks();
  const { subjects, topics, getTopicsForSubject } = useSubjects();

  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [filterPriority, setFilterPriority] = useState('');
  const [sortKey, setSortKey] = useState('deadline');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState('');

  const debouncedSearch = useDebounce(search);

  const { register, handleSubmit, reset, formState: { errors }, watch, setValue } = useForm({
    resolver: yupResolver(taskSchema),
    defaultValues: { priority: 'Medium', status: 'Pending' },
  });

  const watchedSubject = watch('subject');
  const subjectTopics = watchedSubject ? getTopicsForSubject(watchedSubject) : [];

  const displayTasks = useMemo(() => {
    let result = getTasksByTab(activeTab);
    result = getFilteredTasks(result, {
      subject: filterSubject,
      priority: filterPriority,
      search: debouncedSearch,
    });
    result = getSortedTasks(result, sortKey);
    return result;
  }, [activeTab, filterSubject, filterPriority, debouncedSearch, sortKey, tasks, getTasksByTab, getFilteredTasks, getSortedTasks]);

  const openAdd = () => {
    setEditing(null);
    reset({ title: '', subject: '', topic: '', deadline: '', priority: 'Medium', status: 'Pending' });
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditing(task);
    reset({
      title: task.title,
      subject: task.subject,
      topic: task.topic || '',
      deadline: task.deadline ? task.deadline.slice(0, 10) : '',
      priority: task.priority,
      status: task.status,
    });
    setModalOpen(true);
  };

  const onSubmit = (data) => {
    const taskData = {
      ...data,
      deadline: new Date(data.deadline).toISOString(),
    };
    if (editing) {
      updateTask(editing.id, taskData);
      toast.success('Task updated!');
    } else {
      addTask(taskData);
      toast.success('Task added!');
    }
    setModalOpen(false);
  };

  const handleToggle = (id, status) => {
    updateTask(id, { status });
    toast.success(status === 'Completed' ? 'Task completed! 🎉' : 'Task reopened');
  };

  const handleDelete = (id) => {
    deleteTask(id);
    toast.info('Task deleted');
  };

  return (
    <div>
      <div className="page-header">
        <h1>✅ Tasks</h1>
      </div>

      {/* Tabs */}
      <div className="tasks-tabs">
        <div className="tabs">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="tasks-toolbar">
        <SearchBar value={search} onChange={setSearch} placeholder="Search tasks..." />
        <div className="tasks-filters">
          <select className="select" value={filterSubject} onChange={e => setFilterSubject(e.target.value)}>
            <option value="">All Subjects</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select className="select" value={filterPriority} onChange={e => setFilterPriority(e.target.value)}>
            <option value="">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <select className="select" value={sortKey} onChange={e => setSortKey(e.target.value)}>
            <option value="deadline">Sort: Due Date</option>
            <option value="priority">Sort: Priority</option>
            <option value="subject">Sort: Subject</option>
          </select>
        </div>
      </div>

      <div className="task-count">{displayTasks.length} task{displayTasks.length !== 1 ? 's' : ''}</div>

      {/* Task List */}
      <div className="tasks-grid">
        <AnimatePresence>
          {displayTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>No tasks found</h3>
              <p>Try adjusting your filters or add a new task</p>
            </div>
          ) : (
            displayTasks.map((task, i) => (
              <TaskCard
                key={task.id}
                task={task}
                index={i}
                onEdit={openEdit}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))
          )}
        </AnimatePresence>
      </div>

      {/* FAB */}
      <button className="fab" onClick={openAdd} aria-label="Add task" id="add-task-fab">
        <MdAdd />
      </button>

      {/* Task Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Task' : 'Add Task'}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmit(onSubmit)}>
              {editing ? 'Update' : 'Add'}
            </button>
          </>
        }
      >
        <div className="form-group">
          <label className="form-label">Task Title</label>
          <input className="input" placeholder="e.g. Solve 10 binary tree problems" {...register('title')} />
          {errors.title && <span className="form-error">{errors.title.message}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Subject</label>
          <select className="select" {...register('subject')}>
            <option value="">Select Subject</option>
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          {errors.subject && <span className="form-error">{errors.subject.message}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Topic (optional)</label>
          <select className="select" {...register('topic')}>
            <option value="">Select Topic</option>
            {subjectTopics.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Deadline</label>
          <input className="input" type="date" {...register('deadline')} />
          {errors.deadline && <span className="form-error">{errors.deadline.message}</span>}
        </div>
        <div className="form-group">
          <label className="form-label">Priority</label>
          <select className="select" {...register('priority')}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        {editing && (
          <div className="form-group">
            <label className="form-label">Status</label>
            <select className="select" {...register('status')}>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Revision">Revision</option>
            </select>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Tasks;
