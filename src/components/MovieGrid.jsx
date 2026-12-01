import { useNavigate } from "react-router-dom";

const isValidMedia = (value) =>
  typeof value === "string" && value.trim() !== "" && value.trim().toLowerCase() !== "nil";

function MovieGrid({ movies = [], onSelect }) {
  const navigate = useNavigate();

  const handleCardClick = (movie) => {
    if (onSelect) {
      onSelect(movie);
      return;
    }
    if (movie._id) {
      navigate(`/movies/${movie._id}`);
    }
  };

  return (
    <div className="movies-grid">
      {movies.map((movie) => {
        const id = movie._id || movie.id || movie.name;
        const title = movie.name || movie.title || "Untitled";
        const year = movie.releaseYear || movie.year;
        const imageSrc = isValidMedia(movie.poster)
          ? movie.poster
          : isValidMedia(movie.cover)
            ? movie.cover
            : "";

        return (
          <article
            key={id}
            className="movie-grid-card"
            onClick={() => handleCardClick(movie)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleCardClick(movie);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Open details for ${title}`}
          >
            <div className="movie-grid-poster-wrap">
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={title}
                  className="movie-grid-poster"
                  loading="lazy"
                />
              ) : (
                <div className="movie-grid-fallback">No Poster</div>
              )}

              <div className="movie-grid-badges">
                {movie.genre && (
                  <span className="movie-badge-genre">{movie.genre.trim()}</span>
                )}
                {movie.rating !== undefined && movie.rating !== null && (
                  <span className="movie-badge-rating">★ {movie.rating}</span>
                )}
              </div>
            </div>

            <div className="movie-grid-body">
              <div className="movie-grid-header">
                <h3 className="movie-grid-title">{title}</h3>
                {year && <span className="movie-grid-year">{year}</span>}
              </div>
              {movie.desc && <p className="movie-grid-desc">{movie.desc}</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default MovieGrid;
