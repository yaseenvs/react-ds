function MovieSkeleton({ variant = "grid", count = 8 }) {
  if (variant === "details") {
    return (
      <div className="details-skeleton" aria-busy="true" aria-label="Loading movie details">
        <div className="details-skeleton-hero" />
        <div className="details-skeleton-body">
          <div className="skeleton-line title" />
          <div className="skeleton-line" />
          <div className="skeleton-line short" />
        </div>
      </div>
    );
  }

  return (
    <div className="movies-grid" aria-busy="true" aria-label="Loading movies">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="movie-skeleton-card">
          <div className="movie-skeleton-poster" />
          <div className="skeleton-line short" />
          <div className="skeleton-line" />
        </div>
      ))}
    </div>
  );
}

export default MovieSkeleton;
