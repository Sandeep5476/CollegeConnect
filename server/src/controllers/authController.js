const authService = require('../services/authService');

class AuthController {
    async register(req, res, next) {
        try {
            const result = await authService.register(req.body);
            res.status(201).json({ success: true, data: result });
        } catch (err) {
            next(err);
        }
    }

    async login(req, res, next) {
        try {
            const result = await authService.login(req.body);
            res.json({ success: true, data: result });
        } catch (err) {
            next(err);
        }
    }

    async getProfile(req, res, next) {
        try {
            const user = await authService.getProfile(req.user.id);
            res.json({ success: true, data: user });
        } catch (err) {
            next(err);
        }
    }

    async requestVerification(req, res, next) {
        try {
            const user = await authService.requestVerification(req.user.id, req.body);
            res.json({ success: true, data: user, message: 'Verification request submitted' });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new AuthController();
