const router = require('express').Router();
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createTaskRules, updateTaskRules } = require('../middleware/validators');
const { getTasks, createTask, updateTask, deleteTask } = require('../controllers/taskController');

router.use(auth); // every task route needs a valid token

router.route('/').get(getTasks).post(createTaskRules, validate, createTask);
router.route('/:id').put(updateTaskRules, validate, updateTask).delete(deleteTask);

module.exports = router;
