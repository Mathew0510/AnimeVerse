import { useEffect, useState } from "react";
import API from "../services/api";
import AnimeCard from "../components/AnimeCard";

function Watchlist() {
  const [watchlist, setWatchlist] = useState([]);
  const [error, setError] = useState("");

  const fetchWatchlist = async () => {
    try {
      const res = await API.get("/watchlist");
      setWatchlist(res.data);
    } catch (err) {
      setError("Please login to view your watchlist");
    }
  };

  useEffect(() => {
    fetchWatchlist();
  }, []);

  const removeItem = async (animeId) => {
    try {
      await API.delete(`/watchlist/${animeId}`);
      fetchWatchlist();
    } catch (err) {
      alert("Failed to remove anime");
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">My Watchlist</h1>
      <p className="text-gray-400 mb-8">Your saved anime collection.</p>

      {error && (
        <p className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4">
          {error}
        </p>
      )}

      {watchlist.length === 0 ? (
        <p className="text-gray-400">No anime in watchlist yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {watchlist.map((item) => (
            <div key={item._id}>
              <AnimeCard anime={item.anime} />
              <button
                onClick={() => removeItem(item.anime._id)}
                className="w-full mt-3 bg-red-500 py-2 rounded-xl"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Watchlist;