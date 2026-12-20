const Task = require('../models/Task');

// Only these fields can be set from the request body.
const ALLOWED = ['title', 'description', 'subject', 'status', 'priority', 'dueDate'];

const pick = (body) =>
  ALLOWED.reduce((acc, key) => {
    if (body[key] !== undefined) acc[key] = body[key] === '' && key === 'dueDate' ? null : body[key];
    return acc;
  }, {});

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/tasks?status=&priority=&search=
exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority, search } = req.query;
    const filter = { user: req.userId };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };

    // Tasks without a due date go last.
    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    const withDate = tasks.filter((t) => t.dueDate);
    const withoutDate = tasks.filter((t) => !t.dueDate);
    res.json([...withDate, ...withoutDate]);
  } catch (err) {
    next(err);
  }
};

// POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...pick(req.body), user: req.userId });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

// PUT /api/tasks/:id   (also used to move a task between columns)
exports.updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId }, // ownership check
      pick(req.body),
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};
