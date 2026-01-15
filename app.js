import express from "express";
import logRoutes from "./src/interfaces/http/routes/log.routes.js";
import kafkaRoute from "./src/interfaces/http/routes/kafka.routes.js";
const app = express();
app.use(express.json());
app.use("/api/v1", logRoutes);
app.use("/api/v1", kafkaRoute);
app.get("/", (req, res) => {
  res.send("hello World!");
});
export default app;
