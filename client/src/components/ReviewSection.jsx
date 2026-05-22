import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function ReviewSection({ animeId }) {
  const { user } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [formData, setFormData] = useState({
    rating: 10,
    comment: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchReviews = async () => {
    try {
      const res = await API.get(`/reviews/anime/${animeId}`);
      setReviews(res.data);
    } catch (err) {
      console.log("Failed to load reviews", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [animeId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!user) {
      setError("Please login to add a review");
      return;
    }

    try {
      await API.post("/reviews", {
        animeId,
        rating: Number(formData.rating),
        comment: formData.comment
      });

      setMessage("Review submitted successfully 🔥");
      setFormData({ rating: 10, comment: "" });
      fetchReviews();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit review");
    }
  };

  return (
    <section className="mt-14">
      <h2 className="text-3xl font-bold mb-6">Reviews & Ratings</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-card border border-white/10 rounded-3xl p-6 mb-8"
      >
        {message && (
          <p className="bg-green-500/20 text-green-300 p-3 rounded-xl mb-4">
            {message}
          </p>
        )}

        {error && (
          <p className="bg-red-500/20 text-red-300 p-3 rounded-xl mb-4">
            {error}
          </p>
        )}

        <select
          value={formData.rating}
          onChange={(e) =>
            setFormData({ ...formData, rating: e.target.value })
          }
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none mb-4"
        >
          {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((num) => (
            <option key={num} value={num} className="text-black">
              {num}/10
            </option>
          ))}
        </select>

        <textarea
          value={formData.comment}
          onChange={(e) =>
            setFormData({ ...formData, comment: e.target.value })
          }
          placeholder="Write your review..."
          rows="4"
          className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none mb-4"
          required
        />

        <button className="bg-primary px-6 py-3 rounded-xl font-semibold">
          Submit Review
        </button>
      </form>

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-gray-400">No reviews yet.</p>
        ) : (
          reviews.map((review) => (
            <div
              key={review._id}
              className="bg-card border border-white/10 rounded-2xl p-5"
            >
              <div className="flex justify-between mb-2">
                <h3 className="font-bold">{review.user?.name}</h3>
                <span className="text-yellow-400">⭐ {review.rating}/10</span>
              </div>
              <p className="text-gray-300">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default ReviewSection;