import app from "./app.js";
import dotenv from "dotenv";
import { connectDB } from "./src/infrastructure/db/db.js";
import { startConsumer } from "./src/infrastructure/kafka/kafkaConsumer.js";
dotenv.config({ path: "./config.env" });
connectDB();
startConsumer();
app.listen(process.env.PORT || 3000, () => {
  console.log("server is working on 3000");
});
