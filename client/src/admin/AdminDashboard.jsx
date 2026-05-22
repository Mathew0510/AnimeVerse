import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function AdminDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [error, setError] = useState("");

  const fetchAnalytics = async () => {
    try {
      const res = await API.get("/analytics");
      setAnalytics(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load analytics");
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">Admin Dashboard</h1>
      <p className="text-gray-400 mb-8">
        Manage AnimeVerse platform content and analytics.
      </p>

      {error && (
        <p className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-5">
          {error}
        </p>
      )}

      {analytics && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-10">
          <div className="bg-card border border-white/10 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">Users</p>
            <h2 className="text-3xl font-bold">{analytics.totalUsers}</h2>
          </div>

          <div className="bg-card border border-white/10 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">Anime</p>
            <h2 className="text-3xl font-bold">{analytics.totalAnime}</h2>
          </div>

          <div className="bg-card border border-white/10 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">Episodes</p>
            <h2 className="text-3xl font-bold">{analytics.totalEpisodes}</h2>
          </div>

          <div className="bg-card border border-white/10 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">Reviews</p>
            <h2 className="text-3xl font-bold">{analytics.totalReviews}</h2>
          </div>

          <div className="bg-card border border-white/10 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">Watchlist</p>
            <h2 className="text-3xl font-bold">
              {analytics.totalWatchlistItems}
            </h2>
          </div>

          <div className="bg-card border border-white/10 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">History</p>
            <h2 className="text-3xl font-bold">
              {analytics.totalHistoryItems}
            </h2>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <Link
          to="/admin/add-anime"
          className="bg-card border border-white/10 rounded-3xl p-6 hover:border-primary transition"
        >
          <h2 className="text-2xl font-bold mb-2">Add Anime</h2>
          <p className="text-gray-400">Upload new anime details.</p>
        </Link>

        <Link
          to="/admin/manage-anime"
          className="bg-card border border-white/10 rounded-3xl p-6 hover:border-primary transition"
        >
          <h2 className="text-2xl font-bold mb-2">Manage Anime</h2>
          <p className="text-gray-400">Edit or delete anime.</p>
        </Link>

        <Link
          to="/admin/add-episode"
          className="bg-card border border-white/10 rounded-3xl p-6 hover:border-primary transition"
        >
          <h2 className="text-2xl font-bold mb-2">Add Episode</h2>
          <p className="text-gray-400">Add episodes to anime.</p>
        </Link>

        <Link
          to="/admin/manage-episodes"
          className="bg-card border border-white/10 rounded-3xl p-6 hover:border-primary transition"
        >
          <h2 className="text-2xl font-bold mb-2">Manage Episodes</h2>
          <p className="text-gray-400">View and delete episodes.</p>
        </Link>
      </div>
    </main>
  );
}

export default AdminDashboard;