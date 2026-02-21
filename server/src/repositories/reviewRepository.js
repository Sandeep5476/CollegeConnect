const Review = require('../models/Review');

class ReviewRepository {
    async findByCollege(collegeId, options = {}) {
        const { page = 1, limit = 10 } = options;
        const skip = (page - 1) * limit;

        const [reviews, total] = await Promise.all([
            Review.find({ college: collegeId, isApproved: true, isActive: true })
                .populate('author', 'name profilePicUrl')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Review.countDocuments({ college: collegeId, isApproved: true, isActive: true }),
        ]);

        return { reviews, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async create(data) {
        return Review.create(data);
    }

    async findPendingReviews() {
        return Review.find({ isApproved: false, isActive: true })
            .populate('author', 'name email')
            .populate('college', 'name.en slug')
            .lean();
    }

    async approve(id) {
        return Review.findByIdAndUpdate(id, { isApproved: true }, { new: true });
    }

    async reject(id) {
        return Review.findByIdAndUpdate(id, { isActive: false }, { new: true });
    }
}

module.exports = new ReviewRepository();
