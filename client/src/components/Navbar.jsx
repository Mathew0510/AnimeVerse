import { Link, NavLink } from "react-router-dom";
import { Search, User, LogOut, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  const navClass = ({ isActive }) =>
    isActive
      ? "text-white neon-text"
      : "text-gray-300 hover:text-white transition";

  return (
    <nav className="sticky top-0 z-50 bg-black/40 backdrop-blur-2xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-900/50">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-2xl font-extrabold neon-text">
            AnimeVerse
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/anime" className={navClass}>Anime</NavLink>
          <NavLink to="/watchlist" className={navClass}>Watchlist</NavLink>
          <NavLink to="/history" className={navClass}>History</NavLink>
          {user?.role === "admin" && (
            <NavLink to="/admin" className={navClass}>Admin</NavLink>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/anime"
            className="hidden sm:flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm hover:bg-white/20 transition"
          >
            <Search className="w-4 h-4" />
            Search
          </Link>

          {user ? (
            <>
              <span className="hidden lg:inline text-sm text-gray-300">
                Hi, {user.name}
              </span>

              <button
                onClick={logout}
                className="flex items-center gap-2 bg-red-500/90 px-4 py-2 rounded-full text-sm font-semibold hover:scale-105 transition"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-full text-sm font-semibold hover:scale-105 transition shadow-lg shadow-purple-900/40"
            >
              <User className="w-4 h-4" />
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;