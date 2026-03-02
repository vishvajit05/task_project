const Category = require('../models/category.model');
const Task = require('../models/task.model');

// 1. Create Category
exports.createCategory = async (req, res, next) => {
    try {
        req.body.user = req.user._id;

        // Check if category already exists for this user
        const existing = await Category.findOne({
            name: { $regex: new RegExp(`^${req.body.name}$`, 'i') },
            user: req.user._id
        });

        if (existing) {
            return res.status(400).json({ status: 'fail', message: 'Category already exists.' });
        }

        const newCategory = await Category.create(req.body);

        res.status(201).json({
            status: 'success',
            data: {
                category: newCategory
            }
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

// 2. Get User Categories
exports.getUserCategories = async (req, res, next) => {
    try {
        const categories = await Category.find({ user: req.user._id }).sort('name');

        res.status(200).json({
            status: 'success',
            results: categories.length,
            data: {
                categories
            }
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

// 3. Update Category (e.g., Change Color)
exports.updateCategory = async (req, res, next) => {
    try {
        const category = await Category.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!category) {
            return res.status(404).json({ status: 'fail', message: 'Category not found.' });
        }

        res.status(200).json({
            status: 'success',
            data: {
                category
            }
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};

// 4. Delete Category
exports.deleteCategory = async (req, res, next) => {
    try {
        const category = await Category.findOneAndDelete({ _id: req.params.id, user: req.user._id });

        if (!category) {
            return res.status(404).json({ status: 'fail', message: 'Category not found.' });
        }

        // Optional: Pull this category ID from all tasks
        await Task.updateMany(
            { categories: req.params.id, user: req.user._id },
            { $pull: { categories: req.params.id } }
        );

        res.status(204).json({
            status: 'success',
            data: null
        });
    } catch (error) {
        res.status(400).json({ status: 'fail', message: error.message });
    }
};
