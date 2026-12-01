import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import MovieGrid from "../components/MovieGrid";
import MovieSkeleton from "../components/MovieSkeleton";
import "./movies.css";

const API_URL = "http://localhost:5000";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState(["All"]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortBy, setSortBy] = useState("latest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    axios
      .get(`${API_URL}/api/movies`, {
        params: {
          page,
          limit: 12,
          genre: selectedGenre === "All" ? undefined : selectedGenre,
          sort: sortBy,
        },
      })
      .then((res) => {
        if (cancelled) return;
        const data = res.data || {};
        setMovies(data.movies || []);
        setTotalPages(data.totalPages || 0);
        setTotalResults(data.totalResults || 0);
        if (Array.isArray(data.genres) && data.genres.length > 0) {
          setGenres(["All", ...data.genres]);
        }
        setError("");
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.response?.data?.message || "Unable to load movies.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, selectedGenre, sortBy, retryCount]);

  function handleGenreClick(genre) {
    setLoading(true);
    setSelectedGenre(genre);
    setPage(1);
  }

  function handleSortChange(e) {
    setLoading(true);
    setSortBy(e.target.value);
    setPage(1);
  }

  return (
    <div className="movies-page">
      <Sidebar active="movies" />

      <main className="movies-main">
        <header className="movies-header">
          <div>
            <h1>Movies</h1>
            <p className="movies-subtitle">
              Explore the complete catalog ({totalResults} titles)
            </p>
          </div>

          <label className="movies-sort-label">
            Sort by
            <select className="movies-sort-select" value={sortBy} onChange={handleSortChange}>
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="rating">Highest Rated</option>
            </select>
          </label>
        </header>

        <div className="movies-genre-bar">
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              className={`movies-genre-chip ${selectedGenre === genre ? "active" : ""}`}
              onClick={() => handleGenreClick(genre)}
            >
              {genre}
            </button>
          ))}
        </div>

        {loading ? (
          <MovieSkeleton variant="grid" count={8} />
        ) : error ? (
          <div className="movies-state-box error" role="alert">
            <h2>Could not load movies</h2>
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
        ) : movies.length === 0 ? (
          <div className="movies-state-box">
            <h2>No movies found</h2>
            <p>There are no movies matching the selected filter.</p>
            {selectedGenre !== "All" && (
              <button
                type="button"
                className="movies-action-btn secondary"
                onClick={() => handleGenreClick("All")}
              >
                Show All Movies
              </button>
            )}
          </div>
        ) : (
          <>
            <MovieGrid movies={movies} />

            {totalPages > 1 && (
              <nav className="movies-pagination">
                <button
                  type="button"
                  className="movies-page-btn"
                  disabled={page <= 1}
                  onClick={() => {
                    setLoading(true);
                    setPage(page - 1);
                  }}
                >
                  Previous
                </button>
                <span className="movies-page-info">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  className="movies-page-btn"
                  disabled={page >= totalPages}
                  onClick={() => {
                    setLoading(true);
                    setPage(page + 1);
                  }}
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default Movies;
