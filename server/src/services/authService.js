const userRepository = require('../repositories/userRepository');
const jwt = require('jsonwebtoken');

class AuthService {
    generateToken(userId) {
        return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || '7d',
        });
    }

    async register({ name, email, password, role }) {
        // Check if user already exists
        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            const error = new Error('User already exists with this email');
            error.statusCode = 400;
            throw error;
        }

        const user = await userRepository.create({
            name,
            email,
            password,
            role: role || 'Aspirant',
        });

        const token = this.generateToken(user._id);
        return {
            user: { id: user._id, name: user.name, email: user.email, role: user.role },
            token,
        };
    }

    async login({ email, password }) {
        const user = await userRepository.findByEmail(email);
        if (!user) {
            const error = new Error('Invalid email or password');
            error.statusCode = 401;
            throw error;
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            const error = new Error('Invalid email or password');
            error.statusCode = 401;
            throw error;
        }

        const token = this.generateToken(user._id);
        return {
            user: { id: user._id, name: user.name, email: user.email, role: user.role },
            token,
        };
    }

    async getProfile(userId) {
        const user = await userRepository.findById(userId);
        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }
        return user;
    }

    async requestVerification(userId, { collegeName, collegeId, verificationDocUrl, collegeEmail }) {
        return userRepository.update(userId, {
            collegeName,
            collegeId,
            verificationDocUrl,
            collegeEmail,
            verificationStatus: 'pending',
        });
    }
}

module.exports = new AuthService();
