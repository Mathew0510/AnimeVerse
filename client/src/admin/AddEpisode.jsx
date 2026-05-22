import { useEffect, useState } from "react";
import API from "../services/api";

function AddEpisode() {
  const [animeList, setAnimeList] = useState([]);
  const [formData, setFormData] = useState({
    anime: "",
    episodeNumber: "",
    title: "",
    description: "",
    thumbnailUrl: "",
    videoUrl: "",
    duration: "",
    isPublished: true
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchAnime = async () => {
    try {
      const res = await API.get("/anime");
      setAnimeList(res.data);
    } catch (err) {
      setError("Failed to load anime list");
    }
  };

  useEffect(() => {
    fetchAnime();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const payload = {
      ...formData,
      episodeNumber: Number(formData.episodeNumber)
    };

    try {
      await API.post("/episodes", payload);

      setMessage("Episode added successfully 🔥");

      setFormData({
        anime: "",
        episodeNumber: "",
        title: "",
        description: "",
        thumbnailUrl: "",
        videoUrl: "",
        duration: "",
        isPublished: true
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add episode");
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">Add Episode</h1>
      <p className="text-gray-400 mb-8">
        Add licensed anime episode details and video URL.
      </p>

      {message && (
        <p className="bg-green-500/20 text-green-300 p-3 rounded-xl mb-4">
          {message}
        </p>
      )}

      {error && (
        <p className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4">
          {error}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-card border border-white/10 rounded-3xl p-6 space-y-4"
      >
        <select
          name="anime"
          value={formData.anime}
          onChange={handleChange}
          required
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        >
          <option value="">Select Anime</option>
          {animeList.map((anime) => (
            <option key={anime._id} value={anime._id} className="text-black">
              {anime.title}
            </option>
          ))}
        </select>

        <input
          name="episodeNumber"
          type="number"
          value={formData.episodeNumber}
          onChange={handleChange}
          placeholder="Episode Number"
          required
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Episode Title"
          required
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Episode Description"
          rows="4"
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <input
          name="thumbnailUrl"
          value={formData.thumbnailUrl}
          onChange={handleChange}
          placeholder="Episode Thumbnail URL"
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <input
          name="videoUrl"
          value={formData.videoUrl}
          onChange={handleChange}
          placeholder="Video URL / YouTube URL / CDN URL"
          required
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <input
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          placeholder="Duration e.g. 24 min"
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <label className="flex gap-2 items-center">
          <input
            type="checkbox"
            name="isPublished"
            checked={formData.isPublished}
            onChange={handleChange}
          />
          Published
        </label>

        <button className="w-full bg-primary py-3 rounded-xl font-semibold">
          Add Episode
        </button>
      </form>
    </main>
  );
}

export default AddEpisode;