import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    anime: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Anime",
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    comment: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

reviewSchema.index({ user: 1, anime: 1 }, { unique: true });

const Review = mongoose.model("Review", reviewSchema);

export default Review;