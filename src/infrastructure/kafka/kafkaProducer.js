import os from "os";
import { CompressionTypes } from "kafkajs";
import { kafka } from "./kafkaClient.js";

export const producer = kafka.producer();
export const startProducer = async () => {
  await producer.connect();
  console.log("Kafka producer connected");
};
export const sendMessage = async (msg) => {
  try {
    await producer.send({
      topic: "user-logs",
      compression: CompressionTypes.GZIP,
      messages: [
        {
          key: os.hostname(),
          value: JSON.stringify(msg),
        },
      ],
    });
  } catch (error) {
    console.error(`Unable to send message: ${error.message}`, error);
  }
};

process.once("SIGINT", async () => {
  try {
    await producer.disconnect();
    console.log("Producer disconnected");
  } finally {
    process.kill(process.pid, "SIGINT");
  }
});
