import dotenv from "dotenv";
import { Kafka } from "kafkajs";
dotenv.config({ path: "./config.env" });

export const kafka = new Kafka({
  clientId: "my-app",
  brokers: [
    "d5ifqtl3g3kbe68vobig.any.eu-central-1.mpx.prd.cloud.redpanda.com:9092",
  ],
  ssl: true,
  sasl: {
    mechanism: "SCRAM-SHA-256",
    username: process.env.KAFKA_USERNAME,
    password: process.env.KAFKA_PASSWORD,
  },
  connectionTimeout: 10000,
  requestTimeout: 30000,
});
