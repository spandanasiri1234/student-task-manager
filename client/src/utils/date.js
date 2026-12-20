const DAY = 24 * 60 * 60 * 1000;

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

// Dates are stored as UTC midnight; compare by calendar day.
const toLocalDay = (value) => {
  const d = new Date(value);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
};

export const isOverdue = (task) =>
  Boolean(task.dueDate) && task.status !== 'done' && toLocalDay(task.dueDate) < startOfToday();

export const dueLabel = (task) => {
  if (!task.dueDate) return 'No due date';
  const days = Math.round((toLocalDay(task.dueDate) - startOfToday()) / DAY);
  if (task.status === 'done') return `Due ${formatDate(task.dueDate)}`;
  if (days < 0) return `Overdue by ${-days} ${-days === 1 ? 'day' : 'days'}`;
  if (days === 0) return 'Due today';
  if (days === 1) return 'Due tomorrow';
  return `Due ${formatDate(task.dueDate)}`;
};

export const formatDate = (value) =>
  toLocalDay(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

// For <input type="date">
export const toInputDate = (value) => (value ? new Date(value).toISOString().slice(0, 10) : '');
