import { userLogsRepository } from "#infra/db/repositories/connect.js";
export const getUserLogs = async (req, res) => {
  const { userId, action, page, limit } = req.query;
  const filter = {};
  if (userId) filter.userId = userId;
  if (action) filter.action = action;
  const data = await userLogsRepository.find(filter, +page, +limit);
  res.json(data);
};
