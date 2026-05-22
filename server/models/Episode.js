import mongoose from "mongoose";

const episodeSchema = new mongoose.Schema(
  {
    anime: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Anime",
      required: true
    },
    episodeNumber: {
      type: Number,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      default: ""
    },
    thumbnailUrl: {
      type: String,
      default: ""
    },
    videoUrl: {
      type: String,
      required: true
    },
    duration: {
      type: String,
      default: ""
    },
    isPublished: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Episode = mongoose.model("Episode", episodeSchema);

export default Episode;