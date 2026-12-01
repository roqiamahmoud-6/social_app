export default class dbReposatory {
    model;
    constructor(model) {
        this.model = model;
    }
    async create({ data }) {
        return await this.model.create(data);
    }
    async find({ condition, projection = {}, options = {} }) {
        return await this.model.findOne(condition, projection);
    }
    async findall({ condition = {}, options = {}, projection = {} }) {
        return await this.model.find(condition)
            .skip(options.skip || 0)
            .sort(options.sort || 0)
            .limit(options.limit || 10);
    }
    async findbyid({ id, options = {} }) {
        return await this.model.findById(id, options);
    }
    async findByIdAndUpdate({ id, updateData, options }) {
        return await this.model.findByIdAndUpdate(id, { $set: updateData }, { returnDocument: "after", runValidators: true });
    }
    async findoneAndUPDATe({ data, updateData }) {
        return await this.model.findOneAndUpdate(data, { $set: updateData }, { returnDocument: "after", runValidators: true });
    }
    async deleteone({ data }) {
        return await this.model.deleteOne(data);
    }
    paginate = async ({ page = 1, limit = 2, populate, sort, search, }) => {
        page = Number(page) || 1;
        limit = Number(limit) || 2;
        if (page < 1)
            page = 1;
        if (limit < 1)
            limit = 2;
        limit = Math.min(limit, 50);
        const skip = (page - 1) * limit;
        const filter = { ...(search ?? {}) };
        let query = this.model.find(filter).limit(limit).skip(skip);
        if (populate) {
            query = query.populate(populate);
        }
        if (sort) {
            query = query.sort(sort);
        }
        const [data, totalDoc] = await Promise.all([
            query,
            this.model.countDocuments(filter),
        ]);
        const totalPages = Math.ceil(totalDoc / limit);
        return {
            meta: {
                currentPage: page,
                totalPages,
                totalDoc,
                limit,
            },
            data,
        };
    };
}
//# sourceMappingURL=db.reposatory.js.map