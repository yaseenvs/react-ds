const isValidUrl = (value) =>
  typeof value === "string" &&
  value.trim() !== "" &&
  value.trim().toLowerCase() !== "nil" &&
  /^https?:\/\//i.test(value.trim());

function MovieHero({ movie, onBack }) {
  const title = movie.name || movie.title || "Untitled";
  const year = movie.releaseYear || movie.year;
  const backdropSrc = isValidUrl(movie.cover)
    ? movie.cover
    : isValidUrl(movie.poster)
      ? movie.poster
      : "";
  const trailerUrl = isValidUrl(movie.trailer)
    ? movie.trailer
    : isValidUrl(movie.video)
      ? movie.video
      : "";
  const streamUrl = isValidUrl(movie.streamUrl)
    ? movie.streamUrl
    : isValidUrl(movie.watchUrl)
      ? movie.watchUrl
      : "";

  return (
    <section
      className="details-hero"
      style={
        backdropSrc
          ? {
              backgroundImage: `linear-gradient(to top, #000 8%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.45)), url("${backdropSrc}")`,
            }
          : undefined
      }
    >
      <div className="details-hero-inner">
        <button type="button" className="details-back-btn" onClick={onBack}>
          ← Back to Movies
        </button>

        <div className="details-hero-content">
          {isValidUrl(movie.poster) && (
            <img
              src={movie.poster}
              alt={title}
              className="details-hero-poster"
            />
          )}

          <div className="details-hero-meta">
            <h1 className="details-title">{title}</h1>

            <div className="details-chips">
              {year && <span className="details-chip">{year}</span>}
              {movie.genre && (
                <span className="details-chip accent">{movie.genre.trim()}</span>
              )}
              {movie.rating !== undefined && movie.rating !== null && (
                <span className="details-chip">★ {movie.rating}</span>
              )}
              {movie.duration && (
                <span className="details-chip">{movie.duration}</span>
              )}
            </div>

            {movie.desc && <p className="details-short-desc">{movie.desc}</p>}

            <div className="details-actions">
              {streamUrl && (
                <a
                  href={streamUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="details-btn primary"
                >
                  ▶ Watch Now
                </a>
              )}
              {trailerUrl && (
                <a
                  href={trailerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`details-btn ${streamUrl ? "secondary" : "primary"}`}
                >
                  ▶ Watch Trailer
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieHero;
