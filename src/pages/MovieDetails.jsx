import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import MovieHero from "../components/MovieHero";
import RelatedMovies from "../components/RelatedMovies";
import MovieSkeleton from "../components/MovieSkeleton";
import "./movies.css";

const API_URL = "http://localhost:5000";

function getCastNames(castField) {
  if (Array.isArray(castField)) {
    return castField.map((c) => (typeof c === "string" ? c : c?.name)).filter(Boolean);
  }
  if (typeof castField === "string") {
    return castField.split(",").map((name) => name.trim()).filter(Boolean);
  }
  return [];
}

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    let cancelled = false;

    async function loadMovie() {
      try {
        const detailRes = await axios.get(`${API_URL}/api/movies/${id}`);
        if (cancelled) return;
        setMovie(detailRes.data?.movie || null);
        setNotFound(false);
        setError("");

        const relatedRes = await axios
          .get(`${API_URL}/api/movies/${id}/related`, { params: { limit: 6 } })
          .catch(() => ({ data: { movies: [] } }));

        if (!cancelled) {
          setRelated(relatedRes.data?.movies || []);
        }
      } catch (err) {
        if (cancelled) return;
        if (err.response?.status === 400 || err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(err.response?.data?.message || "Unable to load movie details.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadMovie();
    return () => {
      cancelled = true;
    };
  }, [id, retryCount]);

  const castNames = movie ? getCastNames(movie.cast) : [];
  const infoItems = movie
    ? [
        { label: "Director", value: movie.director },
        { label: "Release Date", value: movie.releaseDate || movie.releaseYear || movie.year },
        { label: "Genre", value: movie.genre?.trim() },
        { label: "Language", value: movie.language },
        { label: "Duration", value: movie.duration },
        { label: "Rating", value: movie.rating ? `★ ${movie.rating}` : "" },
        { label: "Production", value: movie.production || movie.productionCompany },
      ].filter((item) => item.value)
    : [];

  return (
    <div className="movies-page">
      <Sidebar active="movies" />

      <main className="details-main">
        {loading ? (
          <MovieSkeleton variant="details" />
        ) : notFound || !movie ? (
          <div className="movies-state-box not-found">
            <h1>Movie Not Found</h1>
            <p>The movie you are looking for does not exist or the link is invalid.</p>
            <button
              type="button"
              className="movies-action-btn"
              onClick={() => navigate("/movies")}
            >
              Browse All Movies
            </button>
          </div>
        ) : error ? (
          <div className="movies-state-box error" role="alert">
            <h1>Something went wrong</h1>
            <p>{error}</p>
            <button
              type="button"
              className="movies-action-btn"
              onClick={() => {
                setLoading(true);
                setRetryCount(retryCount + 1);
              }}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <MovieHero movie={movie} onBack={() => navigate("/movies")} />

            <div className="details-container">
              {(movie.desc || infoItems.length > 0) && (
                <section className="details-section details-info-grid">
                  {movie.desc && (
                    <div className="details-synopsis">
                      <h2 className="details-section-title">Synopsis</h2>
                      <p>{movie.desc}</p>
                    </div>
                  )}

                  {infoItems.length > 0 && (
                    <div className="details-specs">
                      <h2 className="details-section-title">Movie Info</h2>
                      <dl className="details-dl">
                        {infoItems.map((item) => (
                          <div key={item.label} className="details-dl-row">
                            <dt>{item.label}</dt>
                            <dd>{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                </section>
              )}

              {castNames.length > 0 && (
                <section className="details-section">
                  <h2 className="details-section-title">Cast</h2>
                  <div className="details-cast-list">
                    {castNames.map((name) => (
                      <div key={name} className="details-cast-card">
                        <div className="details-cast-initials" aria-hidden="true">
                          {name.charAt(0).toUpperCase()}
                        </div>
                        <div className="details-cast-name">{name}</div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <RelatedMovies movies={related} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default MovieDetails;
