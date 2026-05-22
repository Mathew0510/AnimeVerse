import mongoose from "mongoose";

const animeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    genre: {
      type: [String],
      required: true
    },
    releaseYear: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ["Ongoing", "Completed", "Upcoming"],
      default: "Ongoing"
    },
    language: {
      type: String,
      default: "Japanese"
    },
    rating: {
      type: Number,
      default: 0
    },
    posterUrl: {
      type: String,
      required: true
    },
    bannerUrl: {
      type: String,
      default: ""
    },
    totalEpisodes: {
      type: Number,
      default: 0
    },
    isTrending: {
      type: Boolean,
      default: false
    },
    isFeatured: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

const Anime = mongoose.model("Anime", animeSchema);

export default Anime;