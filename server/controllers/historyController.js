import WatchHistory from "../models/WatchHistory.js";

export const saveHistory = async (req, res) => {
  try {
    const { animeId, episodeId, progress } = req.body;

    const history = await WatchHistory.findOneAndUpdate(
      {
        user: req.user._id,
        episode: episodeId
      },
      {
        user: req.user._id,
        anime: animeId,
        episode: episodeId,
        progress: progress || 0
      },
      {
        new: true,
        upsert: true
      }
    );

    res.json({
      message: "Watch history saved",
      history
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyHistory = async (req, res) => {
  try {
    const history = await WatchHistory.find({ user: req.user._id })
      .populate("anime")
      .populate("episode")
      .sort({ updatedAt: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};