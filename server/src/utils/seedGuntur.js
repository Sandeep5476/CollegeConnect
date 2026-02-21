require('dotenv').config();
const mongoose = require('mongoose');
const College = require('../models/College');

const gunturColleges = [
    {
        name: { en: 'RVR & JC College of Engineering', te: 'ఆర్వీఆర్ & జేసీ కాలేజ్ ఆఫ్ ఇంజినీరింగ్' },
        slug: 'rvr-jc-guntur',
        description: {
            en: 'RVR & JC College of Engineering is one of the top private engineering colleges in Guntur, known for strong placements and academics.',
            te: 'ఆర్వీఆర్ & జేసీ కాలేజ్ ఆఫ్ ఇంజినీరింగ్ గుంటూరులో ఒక ప్రముఖ ప్రైవేట్ ఇంజినీరింగ్ కాలేజీ.',
        },
        type: 'Private',
        location: {
            city: { en: 'Guntur', te: 'గుంటూరు' },
            state: { en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
            pincode: '522019',
            address: { en: 'Chowdavaram, Guntur', te: 'చౌడవరం, గుంటూరు' },
        },
        courses: [
            { name: { en: 'B.Tech CSE', te: 'బి.టెక్ సీఎస్ఈ' }, duration: '4 years', fee: 120000 },
            { name: { en: 'B.Tech ECE', te: 'బి.టెక్ ఈసీఈ' }, duration: '4 years', fee: 110000 },
            { name: { en: 'B.Tech EEE', te: 'బి.టెక్ ఈఈఈ' }, duration: '4 years', fee: 100000 },
        ],
        feeRange: { min: 100000, max: 140000 },
        facilities: ['Library', 'Hostel', 'Placement Cell', 'Labs', 'Sports', 'Wi-Fi', 'Cafeteria'],
        website: 'https://rvr-jc.ac.in',
        averageRating: 4.3,
        totalReviews: 0,
    },
    {
        name: { en: 'Bapatla Engineering College', te: 'బాపట్ల ఇంజినీరింగ్ కాలేజ్' },
        slug: 'bapatla-engineering-college',
        description: {
            en: 'Bapatla Engineering College is a government-aided engineering college near Guntur with affordable fees and decent infrastructure.',
            te: 'బాపట్ల ఇంజినీరింగ్ కాలేజ్ గుంటూరు సమీపంలో ఒక ప్రభుత్వ సహాయ ఇంజినీరింగ్ కాలేజీ.',
        },
        type: 'Government',
        location: {
            city: { en: 'Guntur', te: 'గుంటూరు' },
            state: { en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
            pincode: '522101',
            address: { en: 'Bapatla, Guntur District', te: 'బాపట్ల, గుంటూరు జిల్లా' },
        },
        courses: [
            { name: { en: 'B.Tech CSE', te: 'బి.టెక్ సీఎస్ఈ' }, duration: '4 years', fee: 35000 },
            { name: { en: 'B.Tech ECE', te: 'బి.టెక్ ఈసీఈ' }, duration: '4 years', fee: 35000 },
            { name: { en: 'B.Tech Mechanical', te: 'బి.టెక్ మెకానికల్' }, duration: '4 years', fee: 35000 },
        ],
        feeRange: { min: 30000, max: 45000 },
        facilities: ['Library', 'Hostel', 'Labs', 'Sports', 'Auditorium'],
        website: 'https://becbapatla.ac.in',
        averageRating: 3.9,
        totalReviews: 0,
    },
    {
        name: { en: 'KL University (KLU)', te: 'కేఎల్ యూనివర్సిటీ' },
        slug: 'kl-university-guntur',
        description: {
            en: 'KL University is a deemed university in Vaddeswaram near Guntur, known for excellent placements and modern infrastructure.',
            te: 'కేఎల్ యూనివర్సిటీ గుంటూరు సమీపంలో వడ్డేశ్వరంలో ఒక డీమ్డ్ విశ్వవిద్యాలయం, అద్భుతమైన ప్లేస్‌మెంట్లకు ప్రసిద్ధి.',
        },
        type: 'Deemed',
        location: {
            city: { en: 'Guntur', te: 'గుంటూరు' },
            state: { en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
            pincode: '522502',
            address: { en: 'Vaddeswaram, Guntur District', te: 'వడ్డేశ్వరం, గుంటూరు జిల్లా' },
        },
        courses: [
            { name: { en: 'B.Tech CSE', te: 'బి.టెక్ సీఎస్ఈ' }, duration: '4 years', fee: 200000 },
            { name: { en: 'B.Tech AI & ML', te: 'బి.టెక్ ఏఐ & ఎంఎల్' }, duration: '4 years', fee: 220000 },
            { name: { en: 'B.Tech ECE', te: 'బి.టెక్ ఈసీఈ' }, duration: '4 years', fee: 180000 },
        ],
        feeRange: { min: 180000, max: 250000 },
        facilities: ['Library', 'Hostel', 'Placement Cell', 'Labs', 'Sports Complex', 'Wi-Fi', 'Gym', 'Cafeteria', 'Auditorium'],
        website: 'https://kluniversity.in',
        averageRating: 4.5,
        totalReviews: 0,
    },
    {
        name: { en: 'Vignan University', te: 'విజ్ఞాన్ యూనివర్సిటీ' },
        slug: 'vignan-university-guntur',
        description: {
            en: "Vignan University is a deemed university in Vaddeswaram, Guntur district, offering quality education with strong industry connections.",
            te: 'విజ్ఞాన్ యూనివర్సిటీ గుంటూరు జిల్లా వడ్డేశ్వరంలో ఒక డీమ్డ్ విశ్వవిద్యాలయం.',
        },
        type: 'Deemed',
        location: {
            city: { en: 'Guntur', te: 'గుంటూరు' },
            state: { en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
            pincode: '522213',
            address: { en: 'Vaddeswaram, Guntur District', te: 'వడ్డేశ్వరం, గుంటూరు జిల్లా' },
        },
        courses: [
            { name: { en: 'B.Tech CSE', te: 'బి.టెక్ సీఎస్ఈ' }, duration: '4 years', fee: 150000 },
            { name: { en: 'B.Tech ECE', te: 'బి.టెక్ ఈసీఈ' }, duration: '4 years', fee: 140000 },
        ],
        feeRange: { min: 130000, max: 180000 },
        facilities: ['Library', 'Hostel', 'Placement Cell', 'Labs', 'Sports', 'Wi-Fi', 'Cafeteria'],
        website: 'https://vignan.ac.in',
        averageRating: 4.1,
        totalReviews: 0,
    },
];

(async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');
        const result = await College.insertMany(gunturColleges);
        console.log(`✅ Seeded ${result.length} Guntur engineering colleges`);
        await mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err.message);
        process.exit(1);
    }
})();
