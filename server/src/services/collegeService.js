const collegeRepository = require('../repositories/collegeRepository');

class CollegeService {
    async getAllColleges(queryParams) {
        const { page, limit, search, city, type, course, minFee, maxFee, minRating } = queryParams;

        // If text search query exists, use text search
        if (search) {
            return collegeRepository.search(search);
        }

        // Otherwise use filters
        return collegeRepository.findWithFilters({
            city,
            type,
            courseSearch: course,
            minFee,
            maxFee,
            minRating,
            page: parseInt(page) || 1,
            limit: parseInt(limit) || 10,
        });
    }

    async getCollegeBySlug(slug) {
        const college = await collegeRepository.findBySlug(slug);
        if (!college) {
            const error = new Error('College not found');
            error.statusCode = 404;
            throw error;
        }
        return college;
    }

    async getCollegeById(id) {
        const college = await collegeRepository.findById(id);
        if (!college) {
            const error = new Error('College not found');
            error.statusCode = 404;
            throw error;
        }
        return college;
    }

    async createCollege(data) {
        return collegeRepository.create(data);
    }

    async updateCollege(id, data) {
        const college = await collegeRepository.update(id, data);
        if (!college) {
            const error = new Error('College not found');
            error.statusCode = 404;
            throw error;
        }
        return college;
    }

    async deleteCollege(id) {
        const college = await collegeRepository.delete(id);
        if (!college) {
            const error = new Error('College not found');
            error.statusCode = 404;
            throw error;
        }
        return college;
    }
}

module.exports = new CollegeService();
