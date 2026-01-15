import { sendMessage, startProducer } from "#infra/kafka/kafkaProducer.js";

await startProducer();

export const testKafka = async (req, res) => {
  const msg = req.body;
  await sendMessage(msg);
  res.json({ status: "sent to kafka" });
};
