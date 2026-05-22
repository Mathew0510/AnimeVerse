import Anime from "../models/Anime.js";

export const createAnime = async (req, res) => {
  try {
    const anime = await Anime.create(req.body);

    res.status(201).json({
      message: "Anime added successfully",
      anime
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllAnime = async (req, res) => {
  try {
    const { search, genre, status, language, year, trending, featured } =
      req.query;

    const query = {};

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (genre && genre !== "All") {
      query.genre = { $in: [genre] };
    }

    if (status && status !== "All") {
      query.status = status;
    }

    if (language && language !== "All") {
      query.language = language;
    }

    if (year) {
      query.releaseYear = Number(year);
    }

    if (trending === "true") {
      query.isTrending = true;
    }

    if (featured === "true") {
      query.isFeatured = true;
    }

    const anime = await Anime.find(query).sort({ createdAt: -1 });
    res.json(anime);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSingleAnime = async (req, res) => {
  try {
    const anime = await Anime.findById(req.params.id);

    if (!anime) {
      return res.status(404).json({ message: "Anime not found" });
    }

    res.json(anime);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAnime = async (req, res) => {
  try {
    const anime = await Anime.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!anime) {
      return res.status(404).json({ message: "Anime not found" });
    }

    res.json({
      message: "Anime updated successfully",
      anime
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteAnime = async (req, res) => {
  try {
    const anime = await Anime.findByIdAndDelete(req.params.id);

    if (!anime) {
      return res.status(404).json({ message: "Anime not found" });
    }

    res.json({ message: "Anime deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};