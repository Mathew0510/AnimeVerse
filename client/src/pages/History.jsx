import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function History() {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      const res = await API.get("/history");
      setHistory(res.data);
    } catch (err) {
      setError("Please login to view watch history");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">Watch History</h1>
      <p className="text-gray-400 mb-8">Continue from where you stopped.</p>

      {error && (
        <p className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4">
          {error}
        </p>
      )}

      {history.length === 0 ? (
        <p className="text-gray-400">No watch history yet.</p>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <Link
              key={item._id}
              to={`/watch/${item.episode?._id}`}
              className="bg-card border border-white/10 rounded-2xl p-4 flex gap-4 hover:border-primary transition"
            >
              <img
                src={item.anime?.posterUrl}
                alt={item.anime?.title}
                className="w-24 h-32 object-cover rounded-xl"
              />

              <div>
                <h2 className="text-xl font-bold">{item.anime?.title}</h2>
                <p className="text-primary mt-1">
                  Episode {item.episode?.episodeNumber}: {item.episode?.title}
                </p>
                <p className="text-gray-400 mt-2">
                  Last watched: {new Date(item.updatedAt).toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

export default History;