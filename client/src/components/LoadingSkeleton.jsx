function LoadingSkeleton({ count = 4 }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-card border border-white/10 rounded-2xl overflow-hidden animate-pulse"
        >
          <div className="h-72 bg-white/10"></div>
          <div className="p-4 space-y-3">
            <div className="h-5 bg-white/10 rounded"></div>
            <div className="h-4 bg-white/10 rounded w-2/3"></div>
            <div className="h-4 bg-white/10 rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;