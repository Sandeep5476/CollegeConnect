const reviewService = require('../services/reviewService');

class ReviewController {
    async getByCollege(req, res, next) {
        try {
            const result = await reviewService.getReviewsByCollege(req.params.collegeId, req.query);
            res.json({ success: true, data: result });
        } catch (err) {
            next(err);
        }
    }

    async create(req, res, next) {
        try {
            const review = await reviewService.createReview(req.user.id, req.body);
            res.status(201).json({ success: true, data: review });
        } catch (err) {
            next(err);
        }
    }

    async getPending(req, res, next) {
        try {
            const reviews = await reviewService.getPendingReviews();
            res.json({ success: true, data: reviews });
        } catch (err) {
            next(err);
        }
    }

    async approve(req, res, next) {
        try {
            const review = await reviewService.approveReview(req.params.id);
            res.json({ success: true, data: review });
        } catch (err) {
            next(err);
        }
    }

    async reject(req, res, next) {
        try {
            const review = await reviewService.rejectReview(req.params.id);
            res.json({ success: true, data: review });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new ReviewController();
