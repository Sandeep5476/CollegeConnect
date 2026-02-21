const reviewRepository = require('../repositories/reviewRepository');
const collegeRepository = require('../repositories/collegeRepository');

class ReviewService {
    async getReviewsByCollege(collegeId, queryParams) {
        const { page = 1, limit = 10 } = queryParams;
        return reviewRepository.findByCollege(collegeId, { page: parseInt(page), limit: parseInt(limit) });
    }

    async createReview(userId, data) {
        const review = await reviewRepository.create({
            ...data,
            author: userId,
            overallRating:
                (data.ratings.infrastructure + data.ratings.placement + data.ratings.faculty) / 3,
        });

        // Update college average rating via aggregation
        const Review = require('../models/Review');
        const result = await Review.aggregate([
            { $match: { college: review.college, isApproved: true } },
            { $group: { _id: null, avgRating: { $avg: '$overallRating' }, count: { $sum: 1 } } },
        ]);

        if (result.length > 0) {
            await collegeRepository.update(review.college, {
                averageRating: Math.round(result[0].avgRating * 10) / 10,
                totalReviews: result[0].count,
            });
        }

        return review;
    }

    async getPendingReviews() {
        return reviewRepository.findPendingReviews();
    }

    async approveReview(id) {
        return reviewRepository.approve(id);
    }

    async rejectReview(id) {
        return reviewRepository.reject(id);
    }
}

module.exports = new ReviewService();
