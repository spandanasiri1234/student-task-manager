export default function Filters({ filters, onChange }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });

  return (
    <div className="filters">
      <input
        type="search"
        placeholder="Search tasks by title"
        value={filters.search}
        onChange={set('search')}
        aria-label="Search tasks by title"
      />
      <select value={filters.priority} onChange={set('priority')} aria-label="Filter by priority">
        <option value="">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <select value={filters.status} onChange={set('status')} aria-label="Filter by status">
        <option value="">All statuses</option>
        <option value="todo">To do</option>
        <option value="in-progress">In progress</option>
        <option value="done">Done</option>
      </select>
      {(filters.search || filters.priority || filters.status) && (
        <button
          className="btn btn-ghost"
          onClick={() => onChange({ search: '', priority: '', status: '' })}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
