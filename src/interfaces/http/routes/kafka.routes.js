import { Router } from "express";
import { testKafka } from "#interfaces/http/controllers/kafkatest.controller.js";
const router = Router();
router.post("/testKafka", testKafka);
export default router;
