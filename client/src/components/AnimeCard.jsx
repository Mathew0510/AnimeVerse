import { Link } from "react-router-dom";
import { Play, Star } from "lucide-react";
import { motion } from "framer-motion";

function AnimeCard({ anime }) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 220 }}
    >
      <Link
        to={`/anime/${anime._id || anime.id}`}
        className="group block glass-card rounded-3xl overflow-hidden hover:border-purple-400/70 transition relative"
      >
        <div className="relative h-80 bg-gradient-to-br from-purple-900 to-black overflow-hidden">
          <img
            src={anime.posterUrl || anime.image}
            alt={anime.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

          <div className="absolute top-4 left-4 bg-black/50 backdrop-blur px-3 py-1 rounded-full text-xs flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
            {anime.rating || "0"}
          </div>

          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition flex items-center justify-center bg-black/35">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-5 shadow-xl shadow-purple-900/60">
              <Play className="w-7 h-7 fill-white" />
            </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="font-extrabold text-xl line-clamp-1">
              {anime.title}
            </h3>

            <p className="text-sm text-gray-300 mt-1 line-clamp-1">
              {Array.isArray(anime.genre)
                ? anime.genre.join(" • ")
                : anime.genre}
            </p>
          </div>
        </div>

        <div className="p-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-purple-300">
              {anime.status || "Ongoing"}
            </span>
            <span className="text-gray-400">
              {anime.totalEpisodes || anime.episodes || 0} Episodes
            </span>
          </div>

          <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-gradient-to-r from-purple-500 to-pink-500" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default AnimeCard;