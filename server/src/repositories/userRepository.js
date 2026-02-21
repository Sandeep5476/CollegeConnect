const User = require('../models/User');

class UserRepository {
    async findById(id) {
        return User.findById(id);
    }

    async findByEmail(email) {
        return User.findOne({ email }).select('+password');
    }

    async create(data) {
        return User.create(data);
    }

    async update(id, data) {
        return User.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }

    async findPendingVerifications() {
        return User.find({ verificationStatus: 'pending' }).lean();
    }

    async updateVerificationStatus(id, status) {
        return User.findByIdAndUpdate(
            id,
            { verificationStatus: status, role: status === 'approved' ? 'VerifiedStudent' : 'Aspirant' },
            { new: true }
        );
    }
}

module.exports = new UserRepository();
