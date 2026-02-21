const Question = require('../models/QA');

class QARepository {
    async findByCollege(collegeId, options = {}) {
        const { page = 1, limit = 10 } = options;
        const skip = (page - 1) * limit;

        const [questions, total] = await Promise.all([
            Question.find({ college: collegeId, isActive: true })
                .populate('author', 'name profilePicUrl')
                .populate('answers.author', 'name profilePicUrl role')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            Question.countDocuments({ college: collegeId, isActive: true }),
        ]);

        return { questions, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async findById(id) {
        return Question.findById(id)
            .populate('author', 'name profilePicUrl')
            .populate('answers.author', 'name profilePicUrl role');
    }

    async create(data) {
        return Question.create(data);
    }

    async addAnswer(questionId, answer) {
        return Question.findByIdAndUpdate(
            questionId,
            { $push: { answers: answer } },
            { new: true }
        ).populate('answers.author', 'name profilePicUrl role');
    }
}

module.exports = new QARepository();
