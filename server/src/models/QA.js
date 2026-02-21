const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema(
    {
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        body: { type: String, required: true, maxlength: 2000 },
        upvotes: { type: Number, default: 0 },
        isAccepted: { type: Boolean, default: false },
    },
    { timestamps: true }
);

const questionSchema = new mongoose.Schema(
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
        title: { type: String, required: true, maxlength: 300 },
        body: { type: String, required: true, maxlength: 2000 },
        tags: [{ type: String }], // e.g. ["placement", "hostel", "fees"]
        answers: [answerSchema],
        upvotes: { type: Number, default: 0 },
        isResolved: { type: Boolean, default: false },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

questionSchema.index({ college: 1 });
questionSchema.index({ author: 1 });
questionSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Question', questionSchema);
