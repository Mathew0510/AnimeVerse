import express from "express";
import {
  addToWatchlist,
  getMyWatchlist,
  removeFromWatchlist
} from "../controllers/watchlistController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addToWatchlist);
router.get("/", protect, getMyWatchlist);
router.delete("/:animeId", protect, removeFromWatchlist);

export default router;