import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import searchIcon from "../assets/magnifying-glass.svg";
import Sidebar from "../components/Sidebar";
import MovieResultCard from "../components/MovieResultCard";
import SearchSkeletonGrid from "../components/SearchSkeletonGrid";
import "./search.css";

const API_URL = "http://localhost:5000";

function Search() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [popularLoading, setPopularLoading] = useState(true);
  const [error, setError] = useState("");

  // Load popular movies once when page opens
  useEffect(() => {
    let cancelled = false;

    axios
      .get(`${API_URL}/movies`)
      .then((res) => {
        if (!cancelled && Array.isArray(res.data)) {
          setPopularMovies(res.data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setPopularLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Wait 400ms after typing stops, then search MongoDB
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) return;

    let cancelled = false;
    const timer = setTimeout(() => {
      setLoading(true);
      setError("");

      axios
        .get(`${API_URL}/movies/search`, {
          params: { q: trimmed, page, limit: 12 },
        })
        .then((res) => {
          if (cancelled) return;
          const data = res.data || {};
          setMovies(data.movies || []);
          setTotalResults(data.totalResults || 0);
          setTotalPages(data.totalPages || 0);
        })
        .catch(() => {
          if (!cancelled) {
            setError("Unable to reach the movie server. Please try again.");
            setMovies([]);
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, page]);

  function handleQueryChange(e) {
    const value = e.target.value;
    setQuery(value);
    setPage(1);
    if (!value.trim()) {
      setMovies([]);
      setTotalResults(0);
      setTotalPages(0);
      setError("");
      setLoading(false);
    }
  }

  function handleClear() {
    setQuery("");
    setPage(1);
    setMovies([]);
    setTotalResults(0);
    setTotalPages(0);
    setError("");
    setLoading(false);
  }

  const trimmedQuery = query.trim();
  const suggestions = popularMovies
    .map((m) => m.name)
    .filter(Boolean)
    .slice(0, 6);

  return (
    <div className="search-page">
      <Sidebar active="search" />

      <main className="search-main">
        <header className="search-hero">
          <h1 className="search-heading">Search Movies</h1>
          <p className="search-subheading">
            Find your next watch by title — results update live as you type.
          </p>

          <div className="search-bar-wrap">
            <img src={searchIcon} alt="" className="search-bar-icon" aria-hidden="true" />
            <input
              type="text"
              className="search-input"
              value={query}
              onChange={handleQueryChange}
              placeholder="Search for a movie title..."
              aria-label="Search movies by title"
              autoFocus
            />
            {query && (
              <button type="button" className="search-clear-btn" onClick={handleClear}>
                ✕
              </button>
            )}
          </div>
        </header>

        <section className="search-content">
          {!trimmedQuery ? (
            <div className="search-initial">
              <div className="search-welcome-box">
                <h2>Discover Something Great</h2>
                <p>Start typing any part of a movie title above.</p>

                {suggestions.length > 0 && (
                  <div className="search-suggestions">
                    <span className="suggestions-label">Try searching:</span>
                    <div className="suggestions-list">
                      {suggestions.map((title) => (
                        <button
                          key={title}
                          type="button"
                          className="suggestion-chip"
                          onClick={() => {
                            setQuery(title);
                            setPage(1);
                          }}
                        >
                          {title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {popularLoading ? (
                <SearchSkeletonGrid />
              ) : (
                popularMovies.length > 0 && (
                  <div className="popular-section">
                    <h2 className="section-title">Popular in Catalog</h2>
                    <div className="search-grid">
                      {popularMovies.map((movie) => (
                        <MovieResultCard
                          key={movie._id || movie.name}
                          movie={movie}
                          onSelect={(m) => navigate(`/movies/${m._id}`)}
                        />
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          ) : loading ? (
            <SearchSkeletonGrid />
          ) : error ? (
            <div className="search-state-box error" role="alert">
              <h2>Something went wrong</h2>
              <p>{error}</p>
              <button type="button" className="retry-btn" onClick={() => setPage((p) => p)}>
                Try Again
              </button>
            </div>
          ) : movies.length === 0 ? (
            <div className="search-state-box empty">
              <h2>No movies found</h2>
              <p>No movies matched &ldquo;{trimmedQuery}&rdquo;. Try another title.</p>
              <button type="button" className="retry-btn secondary" onClick={handleClear}>
                Clear Search
              </button>
            </div>
          ) : (
            <>
              <div className="results-meta">
                Showing <strong>{movies.length}</strong> of <strong>{totalResults}</strong>{" "}
                results for &ldquo;{trimmedQuery}&rdquo;
              </div>

              <div className="search-grid">
                {movies.map((movie) => (
                  <MovieResultCard
                    key={movie._id || movie.name}
                    movie={movie}
                    onSelect={(m) => navigate(`/movies/${m._id}`)}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <nav className="search-pagination">
                  <button
                    type="button"
                    className="page-btn"
                    disabled={page <= 1}
                    onClick={() => setPage(page - 1)}
                  >
                    Previous
                  </button>
                  <span className="page-indicator">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    type="button"
                    className="page-btn"
                    disabled={page >= totalPages}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default Search;
