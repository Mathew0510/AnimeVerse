import User from "../models/User.js";
import Anime from "../models/Anime.js";
import Episode from "../models/Episode.js";
import Review from "../models/Review.js";
import Watchlist from "../models/Watchlist.js";
import WatchHistory from "../models/WatchHistory.js";

export const getAdminAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAnime = await Anime.countDocuments();
    const totalEpisodes = await Episode.countDocuments();
    const totalReviews = await Review.countDocuments();
    const totalWatchlistItems = await Watchlist.countDocuments();
    const totalHistoryItems = await WatchHistory.countDocuments();

    const latestAnime = await Anime.find()
      .sort({ createdAt: -1 })
      .limit(5);

    const latestEpisodes = await Episode.find()
      .populate("anime", "title")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalUsers,
      totalAnime,
      totalEpisodes,
      totalReviews,
      totalWatchlistItems,
      totalHistoryItems,
      latestAnime,
      latestEpisodes
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};