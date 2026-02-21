const qaRepository = require('../repositories/qaRepository');

class QAService {
    async getQuestionsByCollege(collegeId, queryParams) {
        const { page = 1, limit = 10 } = queryParams;
        return qaRepository.findByCollege(collegeId, { page: parseInt(page), limit: parseInt(limit) });
    }

    async getQuestionById(id) {
        const question = await qaRepository.findById(id);
        if (!question) {
            const error = new Error('Question not found');
            error.statusCode = 404;
            throw error;
        }
        return question;
    }

    async createQuestion(userId, data) {
        return qaRepository.create({ ...data, author: userId });
    }

    async addAnswer(questionId, userId, body) {
        const question = await qaRepository.findById(questionId);
        if (!question) {
            const error = new Error('Question not found');
            error.statusCode = 404;
            throw error;
        }
        return qaRepository.addAnswer(questionId, { author: userId, body });
    }
}

module.exports = new QAService();
