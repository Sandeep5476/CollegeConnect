const collegeService = require('../services/collegeService');

class CollegeController {
    async getAll(req, res, next) {
        try {
            const result = await collegeService.getAllColleges(req.query);
            res.json({ success: true, data: result });
        } catch (err) {
            next(err);
        }
    }

    async getBySlug(req, res, next) {
        try {
            const college = await collegeService.getCollegeBySlug(req.params.slug);
            res.json({ success: true, data: college });
        } catch (err) {
            next(err);
        }
    }

    async getById(req, res, next) {
        try {
            const college = await collegeService.getCollegeById(req.params.id);
            res.json({ success: true, data: college });
        } catch (err) {
            next(err);
        }
    }

    async create(req, res, next) {
        try {
            const college = await collegeService.createCollege(req.body);
            res.status(201).json({ success: true, data: college });
        } catch (err) {
            next(err);
        }
    }

    async update(req, res, next) {
        try {
            const college = await collegeService.updateCollege(req.params.id, req.body);
            res.json({ success: true, data: college });
        } catch (err) {
            next(err);
        }
    }

    async remove(req, res, next) {
        try {
            await collegeService.deleteCollege(req.params.id);
            res.json({ success: true, message: 'College deleted' });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new CollegeController();
