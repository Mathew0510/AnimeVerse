import { Link } from "react-router-dom";

function EmptyState({
  title = "No data found",
  description = "There is nothing to show right now.",
  actionText,
  actionLink
}) {
  return (
    <div className="bg-card border border-white/10 rounded-3xl p-10 text-center">
      <div className="text-5xl mb-4">🌙</div>
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-gray-400 mb-6">{description}</p>

      {actionText && actionLink && (
        <Link
          to={actionLink}
          className="inline-block bg-primary px-6 py-3 rounded-full font-semibold"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
}

export default EmptyState;