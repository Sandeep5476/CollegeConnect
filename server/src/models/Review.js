const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
    {
        college: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'College',
            required: true,
        },
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        // Categorized ratings (1-5)
        ratings: {
            infrastructure: { type: Number, required: true, min: 1, max: 5 },
            placement: { type: Number, required: true, min: 1, max: 5 },
            faculty: { type: Number, required: true, min: 1, max: 5 },
            hostel: { type: Number, min: 1, max: 5, default: null },
            extracurricular: { type: Number, min: 1, max: 5, default: null },
        },
        overallRating: { type: Number, required: true, min: 1, max: 5 },
        title: { type: String, required: true, maxlength: 200 },
        comment: { type: String, required: true, maxlength: 2000 },
        pros: [{ type: String }],
        cons: [{ type: String }],
        isApproved: { type: Boolean, default: false }, // Admin moderation
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

// One review per student per college
reviewSchema.index({ college: 1, author: 1 }, { unique: true });
reviewSchema.index({ college: 1, isApproved: 1 });
reviewSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Review', reviewSchema);
