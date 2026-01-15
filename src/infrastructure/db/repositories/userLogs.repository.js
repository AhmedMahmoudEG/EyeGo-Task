export default class UserLogsRepository {
  constructor(model) {
    this.model = model;
  }

  async save(userLog) {
    const newUserLog = new this.model(userLog);
    return await newUserLog.save();
  }
  async find(filter = {}, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const data = await this.model.find(filter).skip(skip).limit(limit);
    const total = await this.model.countDocuments(filter);
    return { data, total, page, limit };
  }
}
