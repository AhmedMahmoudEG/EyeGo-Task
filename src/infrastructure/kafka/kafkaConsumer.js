import { kafka } from "./kafkaClient.js";
import { processUserLogs } from "#app/processUserLogs.js";

const consumer = kafka.consumer({ groupId: "user-logs-group" });
export const startConsumer = async () => {
  await consumer.connect();
  console.log("Kafka consumer connected");

  await consumer.subscribe({ topic: "user-logs", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const data = JSON.parse(message.value.toString());
      await processUserLogs(data);
    },
  });
};

process.once("SIGINT", async () => {
  try {
    await consumer.disconnect();
    console.log("Consumer disconnected");
  } finally {
    process.kill(process.pid, "SIGINT");
  }
});
