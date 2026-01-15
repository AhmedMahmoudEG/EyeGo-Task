import { userLogsRepository } from "../infrastructure/db/repositories/connect.js";
import { UserLogs } from "../domain/userlogs/userLogs.js";

export const processUserLogs = async (msg) => {
  const userLog = new UserLogs(msg);

  if (!userLog.isValid()) {
    console.log("Invalid user log, skipped:", msg);
    return;
  }

  await userLogsRepository.save({
    userId: userLog.userId,
    timestamp: userLog.timestamp,
    action: userLog.action,
    details: userLog.details,
    processedAt: userLog.processedAt,
  });
};
