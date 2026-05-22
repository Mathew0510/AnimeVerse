import { useEffect, useState } from "react";
import API from "../services/api";

function ManageEpisodes() {
  const [episodes, setEpisodes] = useState([]);
  const [error, setError] = useState("");

  const fetchEpisodes = async () => {
    try {
      const res = await API.get("/episodes");
      setEpisodes(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load episodes");
    }
  };

  useEffect(() => {
    fetchEpisodes();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this episode?");

    if (!confirmDelete) return;

    try {
      await API.delete(`/episodes/${id}`);
      fetchEpisodes();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete episode");
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">Manage Episodes</h1>
      <p className="text-gray-400 mb-8">View and delete uploaded episodes.</p>

      {error && (
        <p className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4">
          {error}
        </p>
      )}

      <div className="bg-card border border-white/10 rounded-3xl overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/10">
            <tr>
              <th className="p-4">Anime</th>
              <th className="p-4">Episode</th>
              <th className="p-4">Title</th>
              <th className="p-4">Published</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {episodes.map((episode) => (
              <tr key={episode._id} className="border-t border-white/10">
                <td className="p-4">{episode.anime?.title}</td>
                <td className="p-4">Episode {episode.episodeNumber}</td>
                <td className="p-4">{episode.title}</td>
                <td className="p-4">
                  {episode.isPublished ? "Yes" : "No"}
                </td>
                <td className="p-4">
                  <button
                    onClick={() => handleDelete(episode._id)}
                    className="bg-red-500 px-4 py-2 rounded-xl text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {episodes.length === 0 && (
              <tr>
                <td className="p-4 text-gray-400" colSpan="5">
                  No episodes added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default ManageEpisodes;