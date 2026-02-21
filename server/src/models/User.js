const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            maxlength: 100,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            minlength: 6,
            select: false, // Never return password by default
        },
        role: {
            type: String,
            enum: ['Aspirant', 'VerifiedStudent', 'Admin'],
            default: 'Aspirant',
        },
        // Verification fields for VerifiedStudent
        collegeName: { type: String, default: '' },
        collegeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'College',
            default: null,
        },
        verificationStatus: {
            type: String,
            enum: ['pending', 'approved', 'rejected', 'not_applicable'],
            default: 'not_applicable',
        },
        verificationDocUrl: { type: String, default: '' }, // uploaded ID card URL
        collegeEmail: { type: String, default: '' }, // for email-based verification
        profilePicUrl: { type: String, default: '' },
        preferredLanguage: {
            type: String,
            enum: ['en', 'te'],
            default: 'en',
        },
    },
    { timestamps: true }
);

// Index for frequent queries
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });

// Hash password before saving
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
