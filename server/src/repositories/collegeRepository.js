const College = require('../models/College');

class CollegeRepository {
    async findAll(filter = {}, options = {}) {
        const { page = 1, limit = 10, sort = { createdAt: -1 } } = options;
        const skip = (page - 1) * limit;

        const [colleges, total] = await Promise.all([
            College.find(filter).sort(sort).skip(skip).limit(limit).lean(),
            College.countDocuments(filter),
        ]);

        return { colleges, total, page, limit, totalPages: Math.ceil(total / limit) };
    }

    async findById(id) {
        return College.findById(id).lean();
    }

    async findBySlug(slug) {
        return College.findOne({ slug }).lean();
    }

    async create(data) {
        return College.create(data);
    }

    async update(id, data) {
        return College.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }

    async delete(id) {
        return College.findByIdAndDelete(id);
    }

    async search(query) {
        return College.find(
            { $text: { $search: query } },
            { score: { $meta: 'textScore' } }
        )
            .sort({ score: { $meta: 'textScore' } })
            .lean();
    }

    async findWithFilters({ city, type, courseSearch, minFee, maxFee, minRating, page = 1, limit = 10 }) {
        const filter = { isActive: true };

        if (city) filter['location.city.en'] = new RegExp(city, 'i');
        if (type) filter.type = type;
        if (courseSearch) filter['courses.name.en'] = new RegExp(courseSearch, 'i');
        if (minFee || maxFee) {
            filter['feeRange.min'] = {};
            if (minFee) filter['feeRange.min'].$gte = Number(minFee);
            if (maxFee) filter['feeRange.max'] = { $lte: Number(maxFee) };
        }
        if (minRating) filter.averageRating = { $gte: Number(minRating) };

        return this.findAll(filter, { page, limit, sort: { averageRating: -1 } });
    }
}

module.exports = new CollegeRepository();
