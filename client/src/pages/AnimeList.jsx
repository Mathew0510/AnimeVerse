import { useEffect, useState } from "react";
import API from "../services/api";
import AnimeCard from "../components/AnimeCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import EmptyState from "../components/EmptyState";

function AnimeList() {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: "",
    genre: "All",
    status: "All",
    language: "All",
    year: ""
  });

  const fetchAnime = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams();

      if (filters.search) params.append("search", filters.search);
      if (filters.genre !== "All") params.append("genre", filters.genre);
      if (filters.status !== "All") params.append("status", filters.status);
      if (filters.language !== "All") params.append("language", filters.language);
      if (filters.year) params.append("year", filters.year);

      const res = await API.get(`/anime?${params.toString()}`);
      setAnimeList(res.data);
    } catch (error) {
      console.log("Failed to fetch anime", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnime();
  }, []);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchAnime();
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      genre: "All",
      status: "All",
      language: "All",
      year: ""
    });

    setTimeout(() => {
      fetchAnime();
    }, 100);
  };

  return (
    <main className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">Explore Anime</h1>
      <p className="text-gray-400 mb-8">
        Search and filter all available anime collections.
      </p>

      <form
        onSubmit={handleSearch}
        className="bg-card border border-white/10 rounded-3xl p-5 mb-8 grid md:grid-cols-6 gap-4"
      >
        <input
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search anime..."
          className="md:col-span-2 bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <select name="genre" value={filters.genre} onChange={handleChange} className="bg-white/10 rounded-xl px-4 py-3 outline-none">
          <option className="text-black">All</option>
          <option className="text-black">Action</option>
          <option className="text-black">Fantasy</option>
          <option className="text-black">Shonen</option>
          <option className="text-black">Romance</option>
          <option className="text-black">Comedy</option>
          <option className="text-black">Horror</option>
          <option className="text-black">Sci-Fi</option>
        </select>

        <select name="status" value={filters.status} onChange={handleChange} className="bg-white/10 rounded-xl px-4 py-3 outline-none">
          <option className="text-black">All</option>
          <option className="text-black">Ongoing</option>
          <option className="text-black">Completed</option>
          <option className="text-black">Upcoming</option>
        </select>

        <select name="language" value={filters.language} onChange={handleChange} className="bg-white/10 rounded-xl px-4 py-3 outline-none">
          <option className="text-black">All</option>
          <option className="text-black">Japanese</option>
          <option className="text-black">English</option>
          <option className="text-black">Tamil</option>
          <option className="text-black">Hindi</option>
        </select>

        <input
          name="year"
          type="number"
          value={filters.year}
          onChange={handleChange}
          placeholder="Year"
          className="bg-white/10 rounded-xl px-4 py-3 outline-none"
        />

        <button className="bg-primary py-3 rounded-xl font-semibold md:col-span-3">
          Search
        </button>

        <button
          type="button"
          onClick={resetFilters}
          className="border border-white/20 py-3 rounded-xl font-semibold md:col-span-3"
        >
          Reset
        </button>
      </form>

      {loading ? (
        <LoadingSkeleton count={8} />
      ) : animeList.length === 0 ? (
        <EmptyState
          title="No anime found"
          description="Try changing search or filters."
          actionText="Reset Search"
          actionLink="/anime"
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {animeList.map((anime) => (
            <AnimeCard key={anime._id} anime={anime} />
          ))}
        </div>
      )}
    </main>
  );
}

export default AnimeList;