export class UserLogs {
  constructor({ userId, timestamp, action, details, processedAt }) {
    this.userId = userId;
    this.timestamp = new Date();
    this.action = action;
    this.details = details;
    this.processedAt = processedAt || new Date();
  }

  isValid() {
    if (!this.userId || !this.action) {
      return false;
    }
    return true;
  }
}
