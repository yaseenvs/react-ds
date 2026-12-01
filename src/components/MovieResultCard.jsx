import { useNavigate } from "react-router-dom";

function MovieResultCard({ movie, onSelect }) {
  const navigate = useNavigate();
  const releaseYear = movie.releaseYear || movie.year;
  const title = movie.name || movie.title || "Untitled";
  const imageSrc = movie.poster || movie.cover;

  const handleClick = () => {
    if (movie._id) {
      navigate(`/movies/${movie._id}`);
      return;
    }
    onSelect?.(movie);
  };

  return (
    <article
      className="search-card"
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${title}`}
    >
      <div className="search-card-poster-wrap">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={title}
            className="search-card-poster"
            loading="lazy"
          />
        ) : (
          <div className="search-card-poster-fallback">No Poster</div>
        )}
        <div className="search-card-overlay">
          {movie.genre && <span className="search-card-genre">{movie.genre.trim()}</span>}
        </div>
      </div>

      <div className="search-card-body">
        <div className="search-card-header">
          <h3 className="search-card-title">{title}</h3>
          {releaseYear && <span className="search-card-year">{releaseYear}</span>}
        </div>
        {movie.desc && <p className="search-card-desc">{movie.desc}</p>}
      </div>
    </article>
  );
}

export default MovieResultCard;
