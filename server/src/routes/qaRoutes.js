const express = require('express');
const router = express.Router();
const qaController = require('../controllers/qaController');
const { protect, authorize } = require('../middlewares/auth');

// Public
router.get('/college/:collegeId', qaController.getByCollege);
router.get('/:id', qaController.getById);

// Aspirants can ask questions
router.post('/', protect, qaController.create);

// VerifiedStudents (and Admins) can answer
router.post('/:id/answer', protect, authorize('VerifiedStudent', 'Admin'), qaController.addAnswer);

module.exports = router;
