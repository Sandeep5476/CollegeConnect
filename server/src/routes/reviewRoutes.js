const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { protect, authorize } = require('../middlewares/auth');

// Public
router.get('/college/:collegeId', reviewController.getByCollege);

// Verified Student only
router.post('/', protect, authorize('VerifiedStudent'), reviewController.create);

// Admin moderation
router.get('/pending', protect, authorize('Admin'), reviewController.getPending);
router.put('/:id/approve', protect, authorize('Admin'), reviewController.approve);
router.put('/:id/reject', protect, authorize('Admin'), reviewController.reject);

module.exports = router;
