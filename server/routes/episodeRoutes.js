import express from "express";
import {
  createEpisode,
  getEpisodesByAnime,
  getSingleEpisode,
  getAllEpisodes,
  updateEpisode,
  deleteEpisode
} from "../controllers/episodeController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/", protect, adminOnly, getAllEpisodes);
router.get("/anime/:animeId", getEpisodesByAnime);
router.get("/:id", getSingleEpisode);

router.post("/", protect, adminOnly, createEpisode);
router.put("/:id", protect, adminOnly, updateEpisode);
router.delete("/:id", protect, adminOnly, deleteEpisode);

export default router;