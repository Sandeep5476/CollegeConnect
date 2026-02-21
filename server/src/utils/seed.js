const mongoose = require('mongoose');
const dotenv = require('dotenv');
const College = require('../models/College');
const User = require('../models/User');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/college_connect';

const seedColleges = [
    {
        name: { en: 'JNTU Hyderabad', te: 'జేఎన్‌టీయూ హైదరాబాద్' },
        slug: 'jntu-hyderabad',
        description: {
            en: 'Jawaharlal Nehru Technological University, Hyderabad is a premier engineering university in Telangana.',
            te: 'జవహర్‌లాల్ నెహ్రూ టెక్నలాజికల్ యూనివర్సిటీ, హైదరాబాద్ తెలంగాణలో ఒక ప్రముఖ ఇంజినీరింగ్ విశ్వవిద్యాలయం.',
        },
        type: 'Government',
        location: {
            city: { en: 'Hyderabad', te: 'హైదరాబాద్' },
            state: { en: 'Telangana', te: 'తెలంగాణ' },
            pincode: '500085',
            address: { en: 'Kukatpally, Hyderabad', te: 'కుకట్‌పల్లి, హైదరాబాద్' },
        },
        courses: [
            { name: { en: 'B.Tech Computer Science', te: 'బి.టెక్ కంప్యూటర్ సైన్స్' }, duration: '4 years', fee: 35000 },
            { name: { en: 'B.Tech Electronics', te: 'బి.టెక్ ఎలక్ట్రానిక్స్' }, duration: '4 years', fee: 35000 },
            { name: { en: 'B.Tech Mechanical', te: 'బి.టెక్ మెకానికల్' }, duration: '4 years', fee: 35000 },
        ],
        feeRange: { min: 35000, max: 50000 },
        facilities: ['Library', 'Hostel', 'Sports Complex', 'Labs', 'Cafeteria', 'Wi-Fi'],
        website: 'https://jntuh.ac.in',
        averageRating: 4.2,
        totalReviews: 0,
    },
    {
        name: { en: 'Osmania University', te: 'ఉస్మానియా విశ్వవిద్యాలయం' },
        slug: 'osmania-university',
        description: {
            en: 'Osmania University is one of the oldest universities in India, located in Hyderabad.',
            te: 'ఉస్మానియా విశ్వవిద్యాలయం భారతదేశంలోని పురాతన విశ్వవిద్యాలయాలలో ఒకటి, హైదరాబాద్‌లో ఉంది.',
        },
        type: 'Government',
        location: {
            city: { en: 'Hyderabad', te: 'హైదరాబాద్' },
            state: { en: 'Telangana', te: 'తెలంగాణ' },
            pincode: '500007',
            address: { en: 'Amberpet, Hyderabad', te: 'అంబర్‌పేట, హైదరాబాద్' },
        },
        courses: [
            { name: { en: 'B.Sc Computer Science', te: 'బి.ఎస్సి కంప్యూటర్ సైన్స్' }, duration: '3 years', fee: 15000 },
            { name: { en: 'B.Com General', te: 'బి.కామ్ జనరల్' }, duration: '3 years', fee: 10000 },
            { name: { en: 'BA English', te: 'బి.ఎ ఇంగ్లీష్' }, duration: '3 years', fee: 8000 },
        ],
        feeRange: { min: 8000, max: 25000 },
        facilities: ['Library', 'Hostel', 'Auditorium', 'Labs', 'Gym'],
        website: 'https://osmania.ac.in',
        averageRating: 4.0,
        totalReviews: 0,
    },
    {
        name: { en: 'VNR VJIET', te: 'వీఎన్ఆర్ వీజేఐఈటీ' },
        slug: 'vnr-vjiet',
        description: {
            en: 'VNR Vignana Jyothi Institute of Engineering and Technology is a private college in Hyderabad known for its placements.',
            te: 'వీఎన్ఆర్ విజ్ఞాన జ్యోతి ఇన్‌స్టిట్యూట్ ఆఫ్ ఇంజినీరింగ్ అండ్ టెక్నాలజీ హైదరాబాద్‌లో ఒక ప్రైవేట్ కాలేజీ.',
        },
        type: 'Private',
        location: {
            city: { en: 'Hyderabad', te: 'హైదరాబాద్' },
            state: { en: 'Telangana', te: 'తెలంగాణ' },
            pincode: '500090',
            address: { en: 'Bachupally, Hyderabad', te: 'బాచుపల్లి, హైదరాబాద్' },
        },
        courses: [
            { name: { en: 'B.Tech CSE', te: 'బి.టెక్ సీఎస్ఈ' }, duration: '4 years', fee: 120000 },
            { name: { en: 'B.Tech IT', te: 'బి.టెక్ ఐటీ' }, duration: '4 years', fee: 110000 },
        ],
        feeRange: { min: 100000, max: 150000 },
        facilities: ['Library', 'Hostel', 'Placement Cell', 'Labs', 'Sports', 'Wi-Fi'],
        website: 'https://vnrvjiet.ac.in',
        averageRating: 4.3,
        totalReviews: 0,
    },
    {
        name: { en: 'CBIT Hyderabad', te: 'సీబీఐటీ హైదరాబాద్' },
        slug: 'cbit-hyderabad',
        description: {
            en: 'Chaitanya Bharathi Institute of Technology is a renowned autonomous engineering college in Hyderabad.',
            te: 'చైతన్య భారతి ఇన్‌స్టిట్యూట్ ఆఫ్ టెక్నాలజీ హైదరాబాద్‌లో ఒక ప్రసిద్ధ స్వయంప్రతిపత్త ఇంజినీరింగ్ కాలేజీ.',
        },
        type: 'Autonomous',
        location: {
            city: { en: 'Hyderabad', te: 'హైదరాబాద్' },
            state: { en: 'Telangana', te: 'తెలంగాణ' },
            pincode: '500075',
            address: { en: 'Gandipet, Hyderabad', te: 'గండిపేట, హైదరాబాద్' },
        },
        courses: [
            { name: { en: 'B.Tech CSE', te: 'బి.టెక్ సీఎస్ఈ' }, duration: '4 years', fee: 95000 },
            { name: { en: 'B.Tech ECE', te: 'బి.టెక్ ఈసీఈ' }, duration: '4 years', fee: 85000 },
            { name: { en: 'B.Tech Civil', te: 'బి.టెక్ సివిల్' }, duration: '4 years', fee: 75000 },
        ],
        feeRange: { min: 75000, max: 120000 },
        facilities: ['Library', 'Hostel', 'Labs', 'Auditorium', 'Sports Complex'],
        website: 'https://cbit.ac.in',
        averageRating: 4.4,
        totalReviews: 0,
    },
];

const seedAdmin = {
    name: 'Admin User',
    email: 'admin@collegeconnect.com',
    password: 'Admin@123',
    role: 'Admin',
    verificationStatus: 'not_applicable',
};

const seed = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ Connected to MongoDB for seeding');

        // Clear existing data
        await College.deleteMany({});
        await User.deleteMany({ role: 'Admin' });

        // Seed colleges
        await College.insertMany(seedColleges);
        console.log(`✅ Seeded ${seedColleges.length} colleges`);

        // Seed admin user
        await User.create(seedAdmin);
        console.log('✅ Seeded admin user (admin@collegeconnect.com / Admin@123)');

        await mongoose.connection.close();
        console.log('✅ Seeding complete. Connection closed.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err.message);
        process.exit(1);
    }
};

seed();
