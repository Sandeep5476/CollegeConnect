const qaService = require('../services/qaService');

class QAController {
    async getByCollege(req, res, next) {
        try {
            const result = await qaService.getQuestionsByCollege(req.params.collegeId, req.query);
            res.json({ success: true, data: result });
        } catch (err) {
            next(err);
        }
    }

    async getById(req, res, next) {
        try {
            const question = await qaService.getQuestionById(req.params.id);
            res.json({ success: true, data: question });
        } catch (err) {
            next(err);
        }
    }

    async create(req, res, next) {
        try {
            const question = await qaService.createQuestion(req.user.id, req.body);
            res.status(201).json({ success: true, data: question });
        } catch (err) {
            next(err);
        }
    }

    async addAnswer(req, res, next) {
        try {
            const question = await qaService.addAnswer(req.params.id, req.user.id, req.body.body);
            res.status(201).json({ success: true, data: question });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new QAController();
