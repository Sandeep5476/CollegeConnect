const mongoose = require('mongoose');

// i18n helper sub-schema for bilingual text fields
const localizedString = {
    en: { type: String, required: true },
    te: { type: String, default: '' },
};

const courseSchema = new mongoose.Schema(
    {
        name: localizedString,
        duration: { type: String, required: true }, // e.g. "4 years"
        fee: { type: Number, required: true },
    },
    { _id: false }
);

const collegeSchema = new mongoose.Schema(
    {
        name: localizedString,
        slug: {
            type: String,
            unique: true,
            lowercase: true,
            trim: true,
            required: true,
        },
        description: localizedString,
        type: {
            type: String,
            enum: ['Government', 'Private', 'Deemed', 'Autonomous'],
            required: true,
        },
        location: {
            city: localizedString,
            state: localizedString,
            pincode: { type: String, required: true },
            address: localizedString,
        },
        courses: [courseSchema],
        feeRange: {
            min: { type: Number, default: 0 },
            max: { type: Number, default: 0 },
        },
        cutoffMarks: {
            type: Map,
            of: Number, // e.g. { "B.Tech CSE": 180, "B.Tech ECE": 160 }
            default: {},
        },
        facilities: [{ type: String }], // e.g. ["Library", "Hostel", "Lab"]
        imageUrl: { type: String, default: '' },
        website: { type: String, default: '' },
        contactEmail: { type: String, default: '' },
        contactPhone: { type: String, default: '' },
        averageRating: { type: Number, default: 0, min: 0, max: 5 },
        totalReviews: { type: Number, default: 0 },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

// Indexes for search & filter performance
collegeSchema.index({ slug: 1 });
collegeSchema.index({ 'name.en': 'text', 'description.en': 'text' });
collegeSchema.index({ 'location.city.en': 1 });
collegeSchema.index({ type: 1 });
collegeSchema.index({ averageRating: -1 });

module.exports = mongoose.model('College', collegeSchema);
