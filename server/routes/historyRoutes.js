import express from "express";
import {
  saveHistory,
  getMyHistory
} from "../controllers/historyController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, saveHistory);
router.get("/", protect, getMyHistory);

export default router;