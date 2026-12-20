import { useState } from 'react';
import api, { getErrorMessage } from '../services/api.js';
import { toInputDate } from '../utils/date.js';

const EMPTY = {
  title: '',
  subject: 'General',
  description: '',
  priority: 'medium',
  status: 'todo',
  dueDate: '',
};

// Used for both "add" (task is null) and "edit" (task is passed in).
export default function TaskForm({ task, onSaved, onClose }) {
  const [form, setForm] = useState(
    task ? { ...EMPTY, ...task, dueDate: toInputDate(task.dueDate) } : EMPTY
  );
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const validate = () => {
    const found = {};
    if (!form.title.trim()) found.title = 'Enter a title for the task';
    else if (form.title.trim().length > 100) found.title = 'Title can be at most 100 characters';
    if (form.description.length > 500) found.description = 'Description can be at most 500 characters';
    return found;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    setServerError('');
    const payload = {
      title: form.title.trim(),
      subject: form.subject.trim() || 'General',
      description: form.description.trim(),
      priority: form.priority,
      status: form.status,
      dueDate: form.dueDate || null,
    };

    try {
      const res = task
        ? await api.put(`/tasks/${task._id}`, payload)
        : await api.post('/tasks', payload);
      onSaved(res.data, Boolean(task));
    } catch (err) {
      setServerError(getErrorMessage(err));
      setSaving(false);
    }
  };

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="task-form-title">
      <form className="modal" onSubmit={handleSubmit} noValidate>
        <h2 id="task-form-title">{task ? 'Edit task' : 'Add task'}</h2>

        {serverError && <p className="alert">{serverError}</p>}

        <label>
          Title
          <input value={form.title} onChange={set('title')} autoFocus maxLength={120} />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </label>

        <div className="row">
          <label>
            Subject
            <input value={form.subject} onChange={set('subject')} maxLength={50} />
          </label>
          <label>
            Due date
            <input type="date" value={form.dueDate} onChange={set('dueDate')} />
          </label>
        </div>

        <div className="row">
          <label>
            Priority
            <select value={form.priority} onChange={set('priority')}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
          <label>
            Status
            <select value={form.status} onChange={set('status')}>
              <option value="todo">To do</option>
              <option value="in-progress">In progress</option>
              <option value="done">Done</option>
            </select>
          </label>
        </div>

        <label>
          Description
          <textarea rows="3" value={form.description} onChange={set('description')} />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </label>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save task'}
          </button>
        </div>
      </form>
    </div>
  );
}
