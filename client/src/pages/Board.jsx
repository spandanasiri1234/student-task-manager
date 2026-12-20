import { useCallback, useEffect, useMemo, useState } from 'react';
import api, { getErrorMessage } from '../services/api.js';
import Column from '../components/Column.jsx';
import Filters from '../components/Filters.jsx';
import TaskForm from '../components/TaskForm.jsx';
import { isOverdue } from '../utils/date.js';

const COLUMNS = [
  { status: 'todo', title: 'To do' },
  { status: 'in-progress', title: 'In progress' },
  { status: 'done', title: 'Done' },
];

export default function Board() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ search: '', priority: '', status: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formState, setFormState] = useState({ open: false, task: null });

  const loadTasks = useCallback(async () => {
    try {
      const params = {};
      if (filters.search.trim()) params.search = filters.search.trim();
      if (filters.priority) params.priority = filters.priority;
      if (filters.status) params.status = filters.status;
      const res = await api.get('/tasks', { params });
      setTasks(res.data);
      setError('');
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load your tasks.'));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Reload when filters change (debounced so typing does not spam the API).
  useEffect(() => {
    const timer = setTimeout(loadTasks, 300);
    return () => clearTimeout(timer);
  }, [loadTasks]);

  const handleStatusChange = async (task, status) => {
    try {
      const res = await api.put(`/tasks/${task._id}`, { status });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? res.data : t)));
    } catch (err) {
      setError(getErrorMessage(err, 'Could not move the task.'));
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/tasks/${task._id}`);
      setTasks((prev) => prev.filter((t) => t._id !== task._id));
    } catch (err) {
      setError(getErrorMessage(err, 'Could not delete the task.'));
    }
  };

  const handleSaved = () => {
    setFormState({ open: false, task: null });
    loadTasks(); // reload so sorting and filters stay correct
  };

  const stats = useMemo(
    () => ({
      open: tasks.filter((t) => t.status !== 'done').length,
      overdue: tasks.filter(isOverdue).length,
      done: tasks.filter((t) => t.status === 'done').length,
    }),
    [tasks]
  );

  return (
    <main className="board-page">
      <div className="board-top">
        <div>
          <h1>My tasks</h1>
          <p className="stats">
            <span>{stats.open} open</span>
            <span className={stats.overdue ? 'stat-overdue' : ''}>{stats.overdue} overdue</span>
            <span>{stats.done} done</span>
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setFormState({ open: true, task: null })}>
          Add task
        </button>
      </div>

      <Filters filters={filters} onChange={setFilters} />

      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="muted">Loading your tasks...</p>
      ) : (
        <div className="columns">
          {COLUMNS.map((c) => (
            <Column
              key={c.status}
              status={c.status}
              title={c.title}
              tasks={tasks.filter((t) => t.status === c.status)}
              onStatusChange={handleStatusChange}
              onEdit={(task) => setFormState({ open: true, task })}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {formState.open && (
        <TaskForm
          task={formState.task}
          onSaved={handleSaved}
          onClose={() => setFormState({ open: false, task: null })}
        />
      )}
    </main>
  );
}
