require('dotenv').config();
const mongoose = require('mongoose');
const College = require('../models/College');

(async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected');
        await College.create({
            name: { en: 'Vasireddy Venkatadri Institute of Technology (VVIT)', te: 'వాసిరెడ్డి వెంకటాద్రి ఇన్‌స్టిట్యూట్ ఆఫ్ టెక్నాలజీ (వీవీఐటీ)' },
            slug: 'vvit-guntur',
            description: {
                en: 'VVIT is a premier autonomous engineering college in Nambur, Guntur district, known for excellent academics, placements, and a green campus.',
                te: 'వీవీఐటీ గుంటూరు జిల్లా నంబూరులో ఒక ప్రముఖ స్వయంప్రతిపత్త ఇంజినీరింగ్ కాలేజీ, అద్భుతమైన విద్యా ప్రమాణాలు మరియు ప్లేస్‌మెంట్లకు ప్రసిద్ధి.',
            },
            type: 'Autonomous',
            location: {
                city: { en: 'Guntur', te: 'గుంటూరు' },
                state: { en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
                pincode: '522508',
                address: { en: 'Nambur, Guntur District', te: 'నంబూరు, గుంటూరు జిల్లా' },
            },
            courses: [
                { name: { en: 'B.Tech CSE', te: 'బి.టెక్ సీఎస్ఈ' }, duration: '4 years', fee: 130000 },
                { name: { en: 'B.Tech ECE', te: 'బి.టెక్ ఈసీఈ' }, duration: '4 years', fee: 120000 },
                { name: { en: 'B.Tech Mechanical', te: 'బి.టెక్ మెకానికల్' }, duration: '4 years', fee: 110000 },
                { name: { en: 'B.Tech Civil', te: 'బి.టెక్ సివిల్' }, duration: '4 years', fee: 100000 },
            ],
            feeRange: { min: 100000, max: 150000 },
            facilities: ['Library', 'Hostel', 'Placement Cell', 'Labs', 'Sports Complex', 'Wi-Fi', 'Cafeteria', 'Auditorium'],
            website: 'https://vvitguntur.com',
            averageRating: 4.2,
            totalReviews: 0,
        });
        console.log('✅ VVIT Guntur added successfully');
        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('Error:', err.message);
        process.exit(1);
    }
})();
