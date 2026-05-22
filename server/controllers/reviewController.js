import Review from "../models/Review.js";

export const createReview = async (req, res) => {
  try {
    const { animeId, rating, comment } = req.body;

    const existingReview = await Review.findOne({
      user: req.user._id,
      anime: animeId
    });

    if (existingReview) {
      existingReview.rating = rating;
      existingReview.comment = comment;
      await existingReview.save();

      return res.json({
        message: "Review updated successfully",
        review: existingReview
      });
    }

    const review = await Review.create({
      user: req.user._id,
      anime: animeId,
      rating,
      comment
    });

    res.status(201).json({
      message: "Review added successfully",
      review
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAnimeReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ anime: req.params.animeId })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    if (
      review.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await review.deleteOne();

    res.json({ message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};