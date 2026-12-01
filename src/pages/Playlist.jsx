import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import MovieResultCard from "../components/MovieResultCard";
import SearchSkeletonGrid from "../components/SearchSkeletonGrid";
import "./playlist.css";

const STORAGE_KEY = "movie_playlist_ids";

function Playlist() {
  const navigate = useNavigate();
  const [catalog, setCatalog] = useState([]);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/movies")
      .then((res) => setCatalog(Array.isArray(res.data) ? res.data : []))
      .catch(() => setError("Unable to load movies for your playlist."))
      .finally(() => setLoading(false));
  }, []);

  function togglePlaylist(movieId) {
    const next = savedIds.includes(movieId)
      ? savedIds.filter((id) => id !== movieId)
      : [...savedIds, movieId];
    setSavedIds(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  const savedMovies = catalog.filter((m) => savedIds.includes(m._id || m.name));

  return (
    <div className="playlist-page">
      <Sidebar active="playlist" />

      <main className="playlist-main">
        <header className="playlist-header">
          <h1>My Playlist</h1>
          <p>Save your favorite movies to watch later ({savedMovies.length} saved).</p>
        </header>

        {loading ? (
          <SearchSkeletonGrid />
        ) : error ? (
          <div className="playlist-empty">{error}</div>
        ) : (
          <>
            <section className="playlist-section">
              <h2>Saved Watchlist</h2>
              {savedMovies.length === 0 ? (
                <div className="playlist-empty">
                  Your playlist is empty. Add movies from the catalog below.
                </div>
              ) : (
                <div className="playlist-grid">
                  {savedMovies.map((movie) => {
                    const id = movie._id || movie.name;
                    return (
                      <div key={id} className="playlist-item">
                        <MovieResultCard
                          movie={movie}
                          onSelect={(m) => navigate(m._id ? `/movies/${m._id}` : "/movies")}
                        />
                        <button
                          type="button"
                          className="playlist-toggle saved"
                          onClick={() => togglePlaylist(id)}
                        >
                          Remove from Playlist
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="playlist-section">
              <h2>Add from Catalog</h2>
              <div className="playlist-grid">
                {catalog.map((movie) => {
                  const id = movie._id || movie.name;
                  const isSaved = savedIds.includes(id);
                  return (
                    <div key={id} className="playlist-item">
                      <MovieResultCard
                        movie={movie}
                        onSelect={(m) => navigate(m._id ? `/movies/${m._id}` : "/movies")}
                      />
                      <button
                        type="button"
                        className={`playlist-toggle ${isSaved ? "saved" : ""}`}
                        onClick={() => togglePlaylist(id)}
                      >
                        {isSaved ? "Added ✓" : "+ Add to Playlist"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default Playlist;
