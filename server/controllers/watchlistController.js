import Watchlist from "../models/Watchlist.js";

export const addToWatchlist = async (req, res) => {
  try {
    const { animeId } = req.body;

    const exists = await Watchlist.findOne({
      user: req.user._id,
      anime: animeId
    });

    if (exists) {
      return res.status(400).json({ message: "Anime already in watchlist" });
    }

    const item = await Watchlist.create({
      user: req.user._id,
      anime: animeId
    });

    res.status(201).json({
      message: "Added to watchlist",
      item
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.find({ user: req.user._id })
      .populate("anime")
      .sort({ createdAt: -1 });

    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const removeFromWatchlist = async (req, res) => {
  try {
    const item = await Watchlist.findOneAndDelete({
      user: req.user._id,
      anime: req.params.animeId
    });

    if (!item) {
      return res.status(404).json({ message: "Anime not found in watchlist" });
    }

    res.json({ message: "Removed from watchlist" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};