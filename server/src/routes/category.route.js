const express = require('express');
const categoryController = require('../controllers/category.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

// All category operations need authentication
router.use(authMiddleware.protect);

router.route('/')
    .get(categoryController.getUserCategories)
    .post(categoryController.createCategory);

router.route('/:id')
    .patch(categoryController.updateCategory)
    .delete(categoryController.deleteCategory);

module.exports = router;
