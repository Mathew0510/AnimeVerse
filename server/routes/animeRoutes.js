import express from "express";
import {
  createAnime,
  getAllAnime,
  getSingleAnime,
  updateAnime,
  deleteAnime
} from "../controllers/animeController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/", getAllAnime);
router.get("/:id", getSingleAnime);

router.post("/", protect, adminOnly, createAnime);
router.put("/:id", protect, adminOnly, updateAnime);
router.delete("/:id", protect, adminOnly, deleteAnime);

export default router;