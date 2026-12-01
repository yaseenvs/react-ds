import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import MovieResultCard from "../components/MovieResultCard";
import SearchSkeletonGrid from "../components/SearchSkeletonGrid";
import "./trending.css";

function Trending() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/movies")
      .then((res) => setMovies(Array.isArray(res.data) ? res.data : []))
      .catch(() => setError("Unable to load trending titles."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="trend-page">
      <Sidebar active="trending" />

      <main className="trend-main">
        <header className="trend-header">
          <span className="trend-badge">Hot Right Now</span>
          <h1>Trending Now</h1>
          <p>Most watched movies and popular picks from your catalog.</p>
        </header>

        {loading ? (
          <SearchSkeletonGrid />
        ) : error ? (
          <div className="trend-empty">{error}</div>
        ) : movies.length === 0 ? (
          <div className="trend-empty">No trending titles available right now.</div>
        ) : (
          <div className="trend-grid">
            {movies.map((movie, index) => (
              <div key={movie._id || movie.name} className="trend-card-slot">
                <span className="trend-rank">#{index + 1}</span>
                <MovieResultCard
                  movie={movie}
                  onSelect={(m) => navigate(m._id ? `/movies/${m._id}` : "/movies")}
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Trending;
