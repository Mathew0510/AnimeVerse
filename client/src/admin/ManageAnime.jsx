import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function ManageAnime() {
  const [animeList, setAnimeList] = useState([]);
  const [error, setError] = useState("");

  const fetchAnime = async () => {
    try {
      const res = await API.get("/anime");
      setAnimeList(res.data);
    } catch (err) {
      setError("Failed to load anime");
    }
  };

  useEffect(() => {
    fetchAnime();
  }, []);

  const deleteAnime = async (id) => {
    const confirmDelete = window.confirm("Delete this anime?");

    if (!confirmDelete) return;

    try {
      await API.delete(`/anime/${id}`);
      fetchAnime();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete anime");
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-5 py-14">
      <h1 className="text-4xl font-bold mb-3">Manage Anime</h1>
      <p className="text-gray-400 mb-8">
        Edit, update, or delete anime records.
      </p>

      {error && (
        <p className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-5">
          {error}
        </p>
      )}

      <div className="bg-card border border-white/10 rounded-3xl overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/10">
            <tr>
              <th className="p-4">Poster</th>
              <th className="p-4">Title</th>
              <th className="p-4">Status</th>
              <th className="p-4">Year</th>
              <th className="p-4">Episodes</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {animeList.map((anime) => (
              <tr key={anime._id} className="border-t border-white/10">
                <td className="p-4">
                  <img
                    src={anime.posterUrl}
                    alt={anime.title}
                    className="w-14 h-20 object-cover rounded-lg"
                  />
                </td>

                <td className="p-4 font-semibold">{anime.title}</td>
                <td className="p-4">{anime.status}</td>
                <td className="p-4">{anime.releaseYear}</td>
                <td className="p-4">{anime.totalEpisodes}</td>

                <td className="p-4 flex gap-3">
                  <Link
                    to={`/admin/edit-anime/${anime._id}`}
                    className="bg-primary px-4 py-2 rounded-xl text-sm"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteAnime(anime._id)}
                    className="bg-red-500 px-4 py-2 rounded-xl text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {animeList.length === 0 && (
              <tr>
                <td className="p-4 text-gray-400" colSpan="6">
                  No anime added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default ManageAnime;