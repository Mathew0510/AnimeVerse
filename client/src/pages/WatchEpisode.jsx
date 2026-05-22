import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Play,
  Pause,
  Maximize,
  SkipForward,
  Volume2,
  MonitorPlay,
  Sparkles
} from "lucide-react";
import { motion } from "framer-motion";
import Hls from "hls.js";
import API from "../services/api";

function WatchEpisode() {
  const { id } = useParams();

  const videoRef = useRef(null);
  const containerRef = useRef(null);

  const [episode, setEpisode] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [theaterMode, setTheaterMode] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [playerError, setPlayerError] = useState("");

  const [isPlaying, setIsPlaying] = useState(false);

  // ================= FETCH =================

  useEffect(() => {
    const fetchEpisode = async () => {
      setLoading(true);

      try {
        const episodeRes = await API.get(`/episodes/${id}`);

        setEpisode(episodeRes.data);

        const animeId =
          episodeRes.data.anime?._id || episodeRes.data.anime;

        const allEpisodesRes = await API.get(
          `/episodes/anime/${animeId}`
        );

        setEpisodes(allEpisodesRes.data);

        try {
          await API.post("/history", {
            animeId,
            episodeId: episodeRes.data._id,
            progress: 0
          });
        } catch {
          console.log("History save skipped.");
        }
      } catch (error) {
        console.log("Episode fetch failed", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEpisode();
  }, [id]);

  // ================= HLS =================

  useEffect(() => {
    if (!episode?.videoUrl || !videoRef.current) return;

    const url = episode.videoUrl;

    if (url.includes(".m3u8")) {
      if (Hls.isSupported()) {
        const hls = new Hls();

        hls.loadSource(url);
        hls.attachMedia(videoRef.current);

        hls.on(Hls.Events.ERROR, () => {
          setPlayerError("HLS stream failed.");
        });

        return () => hls.destroy();
      }
    }
  }, [episode]);

  // ================= YOUTUBE =================

  const getYoutubeEmbed = (url) => {
    let videoId = "";

    if (url.includes("watch?v=")) {
      videoId = url.split("v=")[1]?.split("&")[0];
    } else if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1];
    }

    return `https://www.youtube.com/embed/${videoId}`;
  };

  // ================= LOADING =================

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#03030a] text-white">
        <motion.div
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-24 h-24 border-4 border-purple-500 border-t-transparent rounded-full"
        />
      </main>
    );
  }

  if (!episode) {
    return (
      <main className="min-h-screen flex items-center justify-center text-white">
        Episode not found.
      </main>
    );
  }

  // ================= DETECT SOURCE =================

  const videoUrl = episode.videoUrl || "";

  const isYoutube =
    videoUrl.includes("youtube.com") ||
    videoUrl.includes("youtu.be");

  const isHls = videoUrl.includes(".m3u8");

  const isDirectVideo =
    videoUrl.includes(".mp4") ||
    videoUrl.includes(".webm") ||
    videoUrl.includes(".ogg");

  // ================= NEXT/PREV =================

  const currentIndex = episodes.findIndex(
    (ep) => ep._id === episode._id
  );

  const previousEpisode =
    currentIndex > 0 ? episodes[currentIndex - 1] : null;

  const nextEpisode =
    currentIndex < episodes.length - 1
      ? episodes[currentIndex + 1]
      : null;

  // ================= THEATER =================

  const toggleTheater = () => {
    setTheaterMode(!theaterMode);
  };

  // ================= FULLSCREEN =================

  const goFullscreen = () => {
    if (!containerRef.current) return;

    if (containerRef.current.requestFullscreen) {
      containerRef.current.requestFullscreen();
    }
  };

  return (
    <main className="min-h-screen bg-[#03030a] text-white">
      {/* HERO BACKGROUND */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-purple-600/20 blur-[180px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-pink-600/10 blur-[180px]" />
      </div>

      {/* MAIN */}

      <div
        className={`relative z-10 ${
          theaterMode
            ? "max-w-full"
            : "max-w-7xl mx-auto px-5"
        } py-8`}
      >
        {/* HEADER */}

        {!theaterMode && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <p className="text-purple-300 font-semibold">
              {episode.anime?.title || "Anime"}
            </p>

            <h1 className="text-5xl font-extrabold mt-3 neon-text">
              Episode {episode.episodeNumber}
            </h1>

            <p className="text-gray-400 mt-4 max-w-3xl text-lg leading-8">
              {episode.description ||
                "Enjoy the futuristic anime streaming experience."}
            </p>
          </motion.div>
        )}

        {/* PLAYER */}

        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl shadow-purple-900/30 ${
            theaterMode
              ? "w-full h-screen rounded-none"
              : ""
          }`}
          onMouseMove={() => {
            setShowControls(true);

            setTimeout(() => {
              setShowControls(false);
            }, 3000);
          }}
        >
          {/* VIDEO */}

          {isYoutube ? (
            <iframe
              src={getYoutubeEmbed(videoUrl)}
              title={episode.title}
              className={`w-full ${
                theaterMode
                  ? "h-screen"
                  : "h-[650px]"
              }`}
              allowFullScreen
            />
          ) : isHls ? (
            <video
              ref={videoRef}
              controls
              autoPlay
              className={`w-full bg-black ${
                theaterMode
                  ? "h-screen"
                  : "h-[650px]"
              }`}
            />
          ) : isDirectVideo ? (
            <video
              ref={videoRef}
              src={videoUrl}
              controls
              autoPlay
              className={`w-full bg-black ${
                theaterMode
                  ? "h-screen"
                  : "h-[650px]"
              }`}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() =>
                setPlayerError(
                  "Video failed to load."
                )
              }
            />
          ) : (
            <div className="h-[650px] flex items-center justify-center bg-black">
              Unsupported video source.
            </div>
          )}

          {/* OVERLAY */}

          {showControls && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 pointer-events-none"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            </motion.div>
          )}

          {/* FLOATING CONTROLS */}

          {showControls && (
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-card px-5 py-3 rounded-full flex items-center gap-4 z-20"
            >
              <button
                className="hover:scale-110 transition"
                onClick={() => {
                  if (videoRef.current.paused) {
                    videoRef.current.play();
                  } else {
                    videoRef.current.pause();
                  }
                }}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </button>

              <button className="hover:scale-110 transition">
                <Volume2 className="w-5 h-5" />
              </button>

              <button
                onClick={toggleTheater}
                className="hover:scale-110 transition"
              >
                <MonitorPlay className="w-5 h-5" />
              </button>

              <button
                onClick={goFullscreen}
                className="hover:scale-110 transition"
              >
                <Maximize className="w-5 h-5" />
              </button>

              {nextEpisode && (
                <Link
                  to={`/watch/${nextEpisode._id}`}
                  className="hover:scale-110 transition"
                >
                  <SkipForward className="w-5 h-5" />
                </Link>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* ERROR */}

        {playerError && (
          <div className="bg-red-500/20 border border-red-500/20 rounded-2xl p-4 mt-4">
            {playerError}
          </div>
        )}

        {/* EXTRA */}

        {!theaterMode && (
          <>
            {/* ACTIONS */}

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="glass-card px-6 py-3 rounded-full hover:bg-white/10 transition">
                ⭐ Add Rating
              </button>

              <button className="glass-card px-6 py-3 rounded-full hover:bg-white/10 transition">
                💜 Add Watchlist
              </button>

              <button className="glass-card px-6 py-3 rounded-full hover:bg-white/10 transition">
                🎬 Trailer
              </button>

              <button className="glass-card px-6 py-3 rounded-full hover:bg-white/10 transition">
                🌐 Subtitles
              </button>
            </div>

            {/* EPISODES */}

            <section className="mt-14">
              <div className="flex items-center gap-3 mb-8">
                <Sparkles className="text-purple-300" />
                <h2 className="text-3xl font-extrabold">
                  Episode Universe
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {episodes.map((ep) => (
                  <Link
                    key={ep._id}
                    to={`/watch/${ep._id}`}
                    className={`glass-card rounded-2xl p-5 hover:border-purple-400 transition ${
                      ep._id === episode._id
                        ? "border-purple-500"
                        : ""
                    }`}
                  >
                    <p className="text-purple-300 text-sm">
                      Episode {ep.episodeNumber}
                    </p>

                    <h3 className="font-bold text-lg mt-2">
                      {ep.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                      {ep.description ||
                        "AnimeVerse futuristic episode."}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}

export default WatchEpisode;