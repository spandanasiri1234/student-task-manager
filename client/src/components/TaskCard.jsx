import { isOverdue, dueLabel } from '../utils/date.js';

const STATUS_OPTIONS = [
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
];

export default function TaskCard({ task, onStatusChange, onEdit, onDelete }) {
  const overdue = isOverdue(task);

  return (
    <article className={`task priority-${task.priority} ${overdue ? 'is-overdue' : ''}`}>
      <h3 className={task.status === 'done' ? 'struck' : ''}>{task.title}</h3>

      <p className="task-meta">
        <span className="subject">{task.subject}</span>
        <span className={`tag tag-${task.priority}`}>{task.priority} priority</span>
      </p>

      {task.description && <p className="task-desc">{task.description}</p>}

      <p className={`due ${overdue ? 'due-overdue' : ''}`}>{dueLabel(task)}</p>

      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task, e.target.value)}
          aria-label={`Move "${task.title}" to another column`}
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <button className="btn btn-ghost" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-ghost btn-danger" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </article>
  );
}
