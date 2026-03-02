const Task = require('../models/task.model');

// 1. Create Task
exports.createTask = async (req, res, next) => {
    try {
        // Attach current user ID to the task
        req.body.user = req.user._id;

        const newTask = await Task.create(req.body);

        res.status(201).json({
            status: 'success',
            data: {
                task: newTask
            }
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

// 2. Get All User Tasks (with filters)
exports.getAllTasks = async (req, res, next) => {
    try {
        // 1. Basic Filtering
        const queryObj = { ...req.query, user: req.user._id };
        const excludedFields = ['page', 'sort', 'limit', 'fields', 'search'];
        excludedFields.forEach(el => delete queryObj[el]);

        // 2. Advanced Filtering (status, priority, etc.)
        let query = Task.find(queryObj);

        // 3. Global Search (via text index)
        if (req.query.search) {
            query = Task.find({
                $text: { $search: req.query.search },
                user: req.user._id
            });
        }

        // 4. Sorting
        if (req.query.sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort('-createdAt'); // Default sort: Most recent first
        }

        const tasks = await query;

        res.status(200).json({
            status: 'success',
            results: tasks.length,
            data: {
                tasks
            }
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

// 3. Update Task
exports.updateTask = async (req, res, next) => {
    try {
        // 1. Find the task and ensure it belongs to the current user
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ status: 'fail', message: 'No task found with that ID or unauthorized.' });
        }

        res.status(200).json({
            status: 'success',
            data: {
                task
            }
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

// 4. Delete Task
exports.deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });

        if (!task) {
            return res.status(404).json({ status: 'fail', message: 'No task found with that ID or unauthorized.' });
        }

        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

// 5. Bulk Operations (Update)
exports.bulkUpdate = async (req, res, next) => {
    try {
        const { ids, updateData } = req.body;

        const result = await Task.updateMany(
            { _id: { $in: ids }, user: req.user._id },
            updateData
        );

        res.status(200).json({
            status: 'success',
            message: `${result.modifiedCount} tasks updated successfully.`
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

// 6. Bulk Operations (Delete)
exports.bulkDelete = async (req, res, next) => {
    try {
        const { ids } = req.body;

        const result = await Task.deleteMany({
            _id: { $in: ids },
            user: req.user._id
        });

        res.status(200).json({
            status: 'success',
            message: `${result.deletedCount} tasks deleted successfully.`
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};
