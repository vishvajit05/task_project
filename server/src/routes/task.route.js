const express = require('express');
const taskController = require('../controllers/task.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

// PROTECT ALL ROUTES (All task operations require authentication)
router.use(authMiddleware.protect);

// 1. Task CRUD
router.route('/')
    .get(taskController.getAllTasks) // Supported filter: ?status=todo&priority=high&search=Bugfix
    .post(taskController.createTask);

router.route('/:id')
    .patch(taskController.updateTask)
    .delete(taskController.deleteTask);

// 2. Bulk Operations
router.patch('/bulk/update', taskController.bulkUpdate); // Requires: { ids: [1, 2, 3], updateData: { status: 'done' } }
router.post('/bulk/delete', taskController.bulkDelete); // Requires: { ids: [1, 2, 3] }

module.exports = router;
