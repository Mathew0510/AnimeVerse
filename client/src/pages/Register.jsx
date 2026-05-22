import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await register(formData);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-5">
      <div className="w-full max-w-md bg-card border border-white/10 rounded-3xl p-8">
        <h1 className="text-3xl font-bold mb-2">Create Account</h1>
        <p className="text-gray-400 mb-6">Join AnimeVerse today.</p>

        {error && <p className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 outline-none"
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 outline-none"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 outline-none"
          />

          <button className="w-full bg-primary py-3 rounded-xl font-semibold">
            Register
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-primary">Login</Link>
        </p>
      </div>
    </main>
  );
}

export default Register;