import mongoose from "mongoose";

const userLogsSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    timestamp: {
      type: Date,
      required: true,
    },
    action: {
      type: String,
      required: true,
      index: true,
    },
    details: {
      type: String,
    },
    processedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamp: true }
);
userLogsSchema.index({ userId: 1, processedAt: -1 });
const userLogsModel = mongoose.model("UserLog", userLogsSchema);
export default userLogsModel;
