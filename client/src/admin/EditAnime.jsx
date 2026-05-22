import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditAnime() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    genre: "",
    releaseYear: "",
    status: "Ongoing",
    language: "Japanese",
    rating: "",
    posterUrl: "",
    bannerUrl: "",
    totalEpisodes: "",
    isTrending: false,
    isFeatured: false
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchAnime = async () => {
    try {
      const res = await API.get(`/anime/${id}`);
      const anime = res.data;

      setFormData({
        title: anime.title || "",
        description: anime.description || "",
        genre: Array.isArray(anime.genre) ? anime.genre.join(", ") : "",
        releaseYear: anime.releaseYear || "",
        status: anime.status || "Ongoing",
        language: anime.language || "Japanese",
        rating: anime.rating || "",
        posterUrl: anime.posterUrl || "",
        bannerUrl: anime.bannerUrl || "",
        totalEpisodes: anime.totalEpisodes || "",
        isTrending: anime.isTrending || false,
        isFeatured: anime.isFeatured || false
      });
    } catch (err) {
      setError("Failed to load anime");
    }
  };

  useEffect(() => {
    fetchAnime();
  }, [id]);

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
      genre: formData.genre.split(",").map((g) => g.trim()),
      releaseYear: Number(formData.releaseYear),
      rating: Number(formData.rating),
      totalEpisodes: Number(formData.totalEpisodes)
    };

    try {
      await API.put(`/anime/${id}`, payload);
      setMessage("Anime updated successfully 🔥");

      setTimeout(() => {
        navigate("/admin/manage-anime");
      }, 800);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update anime");
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">Edit Anime</h1>
      <p className="text-gray-400 mb-8">Update anime details.</p>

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
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Anime Title"
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          rows="5"
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <input
          name="genre"
          value={formData.genre}
          onChange={handleChange}
          placeholder="Genres: Action, Fantasy, Shonen"
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <div className="grid md:grid-cols-2 gap-4">
          <input
            name="releaseYear"
            value={formData.releaseYear}
            onChange={handleChange}
            placeholder="Release Year"
            type="number"
            className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
          />

          <input
            name="language"
            value={formData.language}
            onChange={handleChange}
            placeholder="Language"
            className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            placeholder="Rating"
            type="number"
            step="0.1"
            className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
          />

          <input
            name="totalEpisodes"
            value={formData.totalEpisodes}
            onChange={handleChange}
            placeholder="Total Episodes"
            type="number"
            className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
          />
        </div>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        >
          <option value="Ongoing" className="text-black">Ongoing</option>
          <option value="Completed" className="text-black">Completed</option>
          <option value="Upcoming" className="text-black">Upcoming</option>
        </select>

        <input
          name="posterUrl"
          value={formData.posterUrl}
          onChange={handleChange}
          placeholder="Poster Image URL"
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <input
          name="bannerUrl"
          value={formData.bannerUrl}
          onChange={handleChange}
          placeholder="Banner Image URL"
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <div className="flex gap-6">
          <label className="flex gap-2 items-center">
            <input
              type="checkbox"
              name="isTrending"
              checked={formData.isTrending}
              onChange={handleChange}
            />
            Trending
          </label>

          <label className="flex gap-2 items-center">
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
            />
            Featured
          </label>
        </div>

        <button className="w-full bg-primary py-3 rounded-xl font-semibold">
          Update Anime
        </button>
      </form>
    </main>
  );
}

export default EditAnime;