import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Play, Plus } from "lucide-react";
import API from "../services/api";
import ReviewSection from "../components/ReviewSection";

function AnimeDetails() {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [watchlistMessage, setWatchlistMessage] = useState("");

  useEffect(() => {
    const fetchAnimeDetails = async () => {
      try {
        const animeRes = await API.get(`/anime/${id}`);
        setAnime(animeRes.data);

        const episodeRes = await API.get(`/episodes/anime/${id}`);
        setEpisodes(episodeRes.data);
      } catch (error) {
        console.log("Failed to fetch anime details", error);
      }
    };

    fetchAnimeDetails();
  }, [id]);

  const addToWatchlist = async () => {
    try {
      await API.post("/watchlist", { animeId: id });
      setWatchlistMessage("Added to watchlist 🔥");
    } catch (err) {
      setWatchlistMessage(
        err.response?.data?.message || "Please login to use watchlist"
      );
    }
  };

  if (!anime) {
    return <main className="max-w-7xl mx-auto px-5 py-14">Loading...</main>;
  }

  return (
    <main className="max-w-7xl mx-auto px-5 py-14">
      <div className="grid md:grid-cols-[350px_1fr] gap-10">
        <div className="rounded-3xl overflow-hidden bg-card border border-white/10">
          <img
            src={anime.posterUrl}
            alt={anime.title}
            className="w-full h-[500px] object-cover"
          />
        </div>

        <div>
          <p className="text-primary font-semibold mb-3">{anime.status}</p>
          <h1 className="text-5xl font-extrabold mb-4">{anime.title}</h1>

          <p className="text-gray-300 leading-8 max-w-3xl">
            {anime.description}
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            {anime.genre.map((g) => (
              <span key={g} className="bg-white/10 px-4 py-2 rounded-full">
                {g}
              </span>
            ))}
            <span className="bg-white/10 px-4 py-2 rounded-full">
              {anime.language}
            </span>
            <span className="bg-white/10 px-4 py-2 rounded-full">
              {anime.releaseYear}
            </span>
            <span className="bg-white/10 px-4 py-2 rounded-full">
              ⭐ {anime.rating}
            </span>
          </div>

          {watchlistMessage && (
            <p className="mt-5 bg-white/10 px-4 py-3 rounded-xl text-sm">
              {watchlistMessage}
            </p>
          )}

          <div className="flex gap-4 mt-8">
            {episodes.length > 0 ? (
              <Link
                to={`/watch/${episodes[0]._id}`}
                className="bg-primary px-6 py-3 rounded-full font-semibold flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                Watch Episode 1
              </Link>
            ) : (
              <button className="bg-gray-700 px-6 py-3 rounded-full font-semibold">
                No Episodes Yet
              </button>
            )}

            <button
              onClick={addToWatchlist}
              className="border border-white/20 px-6 py-3 rounded-full font-semibold flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Watchlist
            </button>
          </div>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-3xl font-bold mb-6">Episodes</h2>

        {episodes.length === 0 ? (
          <p className="text-gray-400">No episodes added yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {episodes.map((episode) => (
              <Link
                key={episode._id}
                to={`/watch/${episode._id}`}
                className="bg-card border border-white/10 rounded-2xl overflow-hidden hover:border-primary transition"
              >
                <div className="h-40 bg-black">
                  <img
                    src={
                      episode.thumbnailUrl ||
                      anime.bannerUrl ||
                      anime.posterUrl
                    }
                    alt={episode.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <p className="text-primary text-sm">
                    Episode {episode.episodeNumber}
                  </p>
                  <h3 className="font-bold mt-1">{episode.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">
                    {episode.duration || "Duration not added"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <ReviewSection animeId={id} />
    </main>
  );
}

export default AnimeDetails;