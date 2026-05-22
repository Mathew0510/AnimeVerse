import { useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import AnimeCard from "../components/AnimeCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import EmptyState from "../components/EmptyState";
import FuturisticSection from "../components/FuturisticSection";
import API from "../services/api";

function Home() {
  const [trendingAnime, setTrendingAnime] = useState([]);
  const [featuredAnime, setFeaturedAnime] = useState([]);
  const [latestAnime, setLatestAnime] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHomeData = async () => {
    try {
      setLoading(true);

      const trendingRes = await API.get("/anime?trending=true");
      const featuredRes = await API.get("/anime?featured=true");
      const latestRes = await API.get("/anime");

      setTrendingAnime(trendingRes.data);
      setFeaturedAnime(featuredRes.data);
      setLatestAnime(latestRes.data.slice(0, 8));
    } catch (error) {
      console.log("Failed to load home anime", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHomeData();
  }, []);

  return (
    <div className="futuristic-bg min-h-screen">
      <HeroSection />

      <FuturisticSection
        title="Featured Universe"
        subtitle="Specially highlighted anime collections from the platform."
      >
        {loading ? (
          <LoadingSkeleton count={4} />
        ) : featuredAnime.length === 0 ? (
          <EmptyState
            title="No featured anime yet"
            description="Mark anime as featured from admin panel."
            actionText="Explore Anime"
            actionLink="/anime"
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAnime.slice(0, 4).map((anime) => (
              <AnimeCard key={anime._id} anime={anime} />
            ))}
          </div>
        )}
      </FuturisticSection>

      <FuturisticSection
        title="Trending Now"
        subtitle="Anime titles getting attention from global fans."
      >
        {loading ? (
          <LoadingSkeleton count={4} />
        ) : trendingAnime.length === 0 ? (
          <EmptyState
            title="No trending anime yet"
            description="Mark anime as trending from admin panel."
            actionText="Explore Anime"
            actionLink="/anime"
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingAnime.slice(0, 4).map((anime) => (
              <AnimeCard key={anime._id} anime={anime} />
            ))}
          </div>
        )}
      </FuturisticSection>

      <FuturisticSection
        title="Latest Drops"
        subtitle="Recently uploaded anime collections ready to watch."
      >
        {loading ? (
          <LoadingSkeleton count={8} />
        ) : latestAnime.length === 0 ? (
          <EmptyState
            title="No anime uploaded"
            description="Admin can add anime from dashboard."
            actionText="Go to Admin"
            actionLink="/admin"
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestAnime.map((anime) => (
              <AnimeCard key={anime._id} anime={anime} />
            ))}
          </div>
        )}
      </FuturisticSection>
    </div>
  );
}

export default Home;