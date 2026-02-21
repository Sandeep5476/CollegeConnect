const express = require('express');
const router = express.Router();
const collegeController = require('../controllers/collegeController');
const { protect, authorize } = require('../middlewares/auth');

// Public routes
router.get('/', collegeController.getAll);
router.get('/slug/:slug', collegeController.getBySlug);
router.get('/:id', collegeController.getById);

// Admin-only routes
router.post('/', protect, authorize('Admin'), collegeController.create);
router.put('/:id', protect, authorize('Admin'), collegeController.update);
router.delete('/:id', protect, authorize('Admin'), collegeController.remove);

module.exports = router;
