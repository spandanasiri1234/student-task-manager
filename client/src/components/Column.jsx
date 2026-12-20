import TaskCard from './TaskCard.jsx';

const EMPTY_TEXT = {
  todo: 'Nothing waiting. Add a task to get started.',
  'in-progress': 'Nothing in progress. Move a task here when you start it.',
  done: 'No finished tasks yet.',
};

export default function Column({ status, title, tasks, ...handlers }) {
  return (
    <section className="column" aria-label={title}>
      <header className="column-head">
        <h2>{title}</h2>
        <span className="count">{tasks.length}</span>
      </header>
      {tasks.length === 0 ? (
        <p className="empty">{EMPTY_TEXT[status]}</p>
      ) : (
        tasks.map((t) => <TaskCard key={t._id} task={t} {...handlers} />)
      )}
    </section>
  );
}
