import Episode from "../models/Episode.js";
import Anime from "../models/Anime.js";

export const createEpisode = async (req, res) => {
  try {
    const {
      anime,
      episodeNumber,
      title,
      description,
      thumbnailUrl,
      videoUrl,
      duration,
      isPublished
    } = req.body;

    const animeExists = await Anime.findById(anime);

    if (!animeExists) {
      return res.status(404).json({ message: "Anime not found" });
    }

    const episode = await Episode.create({
      anime,
      episodeNumber,
      title,
      description,
      thumbnailUrl,
      videoUrl,
      duration,
      isPublished
    });

    await Anime.findByIdAndUpdate(anime, {
      $inc: { totalEpisodes: 1 }
    });

    res.status(201).json({
      message: "Episode added successfully",
      episode
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEpisodesByAnime = async (req, res) => {
  try {
    const episodes = await Episode.find({
      anime: req.params.animeId,
      isPublished: true
    }).sort({ episodeNumber: 1 });

    res.json(episodes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSingleEpisode = async (req, res) => {
  try {
    const episode = await Episode.findById(req.params.id).populate("anime");

    if (!episode) {
      return res.status(404).json({ message: "Episode not found" });
    }

    res.json(episode);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllEpisodes = async (req, res) => {
  try {
    const episodes = await Episode.find()
      .populate("anime", "title posterUrl")
      .sort({ createdAt: -1 });

    res.json(episodes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEpisode = async (req, res) => {
  try {
    const episode = await Episode.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!episode) {
      return res.status(404).json({ message: "Episode not found" });
    }

    res.json({
      message: "Episode updated successfully",
      episode
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteEpisode = async (req, res) => {
  try {
    const episode = await Episode.findByIdAndDelete(req.params.id);

    if (!episode) {
      return res.status(404).json({ message: "Episode not found" });
    }

    await Anime.findByIdAndUpdate(episode.anime, {
      $inc: { totalEpisodes: -1 }
    });

    res.json({ message: "Episode deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};