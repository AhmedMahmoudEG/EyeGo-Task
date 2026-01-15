import { Router } from "express";
import { getUserLogs } from "#interfaces/http/controllers/userLogs.controller.js";
const router = Router();
router.get("/logs", getUserLogs);
export default router;
