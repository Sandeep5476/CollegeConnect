const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const reviewController = require('../controllers/reviewController');
const { protect, authorize } = require('../middlewares/auth');

// All admin routes require Admin role
router.use(protect, authorize('Admin'));

// Verification management
router.get('/verifications', adminController.getPendingVerifications);
router.put('/verifications/:id/approve', adminController.approveVerification);
router.put('/verifications/:id/reject', adminController.rejectVerification);

// Review moderation (also available on review routes, but grouped here for admin dashboard)
router.get('/reviews/pending', reviewController.getPending);
router.put('/reviews/:id/approve', reviewController.approve);
router.put('/reviews/:id/reject', reviewController.reject);

module.exports = router;
