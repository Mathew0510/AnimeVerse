import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AnimeList from "./pages/AnimeList";
import AnimeDetails from "./pages/AnimeDetails";
import WatchEpisode from "./pages/WatchEpisode";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Watchlist from "./pages/Watchlist";
import History from "./pages/History";

import AdminDashboard from "./admin/AdminDashboard";
import AddAnime from "./admin/AddAnime";
import ManageAnime from "./admin/ManageAnime";
import EditAnime from "./admin/EditAnime";
import AddEpisode from "./admin/AddEpisode";
import ManageEpisodes from "./admin/ManageEpisodes";

function App() {
  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/anime" element={<AnimeList />} />
        <Route path="/anime/:id" element={<AnimeDetails />} />
        <Route path="/watch/:id" element={<WatchEpisode />} />

        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/history" element={<History />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/add-anime" element={<AddAnime />} />
        <Route path="/admin/manage-anime" element={<ManageAnime />} />
        <Route path="/admin/edit-anime/:id" element={<EditAnime />} />
        <Route path="/admin/add-episode" element={<AddEpisode />} />
        <Route path="/admin/manage-episodes" element={<ManageEpisodes />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;