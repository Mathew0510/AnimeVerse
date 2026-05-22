import { Link } from "react-router-dom";
import { Play, Flame, Sparkles, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

function HeroSection() {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden futuristic-bg anime-grid-bg">
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/40 to-[#03030a]" />

      <motion.div
        className="absolute top-24 right-20 w-72 h-72 bg-purple-600/30 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-20 left-10 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-5 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full text-sm mb-6">
            <Flame className="w-4 h-4 text-orange-400" />
            Global Anime Streaming Universe
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Enter The Future Of{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent neon-text">
              Anime Streaming
            </span>
          </h1>

          <p className="text-gray-300 mt-6 text-lg max-w-xl leading-8">
            Watch licensed anime episodes, discover trending titles, build your
            watchlist, continue watching, and experience a cinematic anime OTT
            platform built for fans worldwide.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/anime"
              className="bg-gradient-to-r from-purple-600 to-pink-600 px-7 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition shadow-xl shadow-purple-900/50"
            >
              <Play className="w-5 h-5 fill-white" />
              Start Watching
            </Link>

            <Link
              to="/register"
              className="glass-card px-7 py-4 rounded-full font-bold hover:bg-white/15 transition"
            >
              Join AnimeVerse
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-10 max-w-xl">
            <div className="glass-card rounded-2xl p-4">
              <p className="text-2xl font-bold">4K</p>
              <p className="text-gray-400 text-sm">Streaming Ready</p>
            </div>

            <div className="glass-card rounded-2xl p-4">
              <p className="text-2xl font-bold">OTT</p>
              <p className="text-gray-400 text-sm">Premium UI</p>
            </div>

            <div className="glass-card rounded-2xl p-4">
              <p className="text-2xl font-bold">24/7</p>
              <p className="text-gray-400 text-sm">Global Access</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hidden lg:block"
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-[2rem] blur-xl opacity-70" />

            <div className="relative glass-card rounded-[2rem] p-5 shadow-2xl">
              <div className="h-[520px] rounded-[1.5rem] bg-gradient-to-br from-[#1c1236] via-[#090912] to-black overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=1200"
                  alt="Anime cinematic"
                  className="w-full h-full object-cover opacity-70"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 text-sm text-purple-300 mb-3">
                    <ShieldCheck className="w-4 h-4" />
                    Licensed Content Platform
                  </div>

                  <h2 className="text-4xl font-extrabold">
                    Cinematic Anime Universe
                  </h2>

                  <p className="text-gray-300 mt-3">
                    Futuristic streaming experience with episodes, history,
                    watchlist, reviews, and admin control.
                  </p>
                </div>
              </div>

              <motion.div
                className="absolute -right-6 top-20 glass-card rounded-2xl p-4"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Sparkles className="text-purple-300" />
                <p className="font-bold mt-2">Trending Now</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;