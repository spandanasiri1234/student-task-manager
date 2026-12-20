const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title can be at most 100 characters'],
    },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    subject: { type: String, trim: true, maxlength: 50, default: 'General' },
    status: {
      type: String,
      enum: { values: ['todo', 'in-progress', 'done'], message: 'Invalid status' },
      default: 'todo',
    },
    priority: {
      type: String,
      enum: { values: ['low', 'medium', 'high'], message: 'Invalid priority' },
      default: 'medium',
    },
    dueDate: { type: Date, default: null },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);
