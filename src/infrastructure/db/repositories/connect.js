import userLogsModel from "#infra/db/models/userLogs.model.js";
import UserLogsRepository from "#infra/db/repositories/userLogs.repository.js";
export const userLogsRepository = new UserLogsRepository(userLogsModel);
