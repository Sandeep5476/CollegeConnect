const userRepository = require('../repositories/userRepository');

class AdminController {
    async getPendingVerifications(req, res, next) {
        try {
            const users = await userRepository.findPendingVerifications();
            res.json({ success: true, data: users });
        } catch (err) {
            next(err);
        }
    }

    async approveVerification(req, res, next) {
        try {
            const user = await userRepository.updateVerificationStatus(req.params.id, 'approved');
            res.json({ success: true, data: user, message: 'Student verified successfully' });
        } catch (err) {
            next(err);
        }
    }

    async rejectVerification(req, res, next) {
        try {
            const user = await userRepository.updateVerificationStatus(req.params.id, 'rejected');
            res.json({ success: true, data: user, message: 'Verification rejected' });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new AdminController();
