import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import MovieResultCard from "../components/MovieResultCard";
import SearchSkeletonGrid from "../components/SearchSkeletonGrid";
import "./series.css";

function Series() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/movies")
      .then((res) => setItems(Array.isArray(res.data) ? res.data : []))
      .catch(() => setError("Unable to load series catalog."))
      .finally(() => setLoading(false));
  }, []);

  const genres = ["All"];
  items.forEach((m) => {
    if (m.genre) {
      m.genre.split(/[,\s]+/).forEach((g) => {
        const clean = g.trim();
        if (clean && !genres.includes(clean)) genres.push(clean);
      });
    }
  });

  const filtered =
    selectedGenre === "All"
      ? items
      : items.filter((m) => m.genre?.toLowerCase().includes(selectedGenre.toLowerCase()));

  return (
    <div className="page-shell">
      <Sidebar active="series" />

      <main className="page-main">
        <header className="page-header">
          <h1>TV Series</h1>
          <p>Browse shows and episodes from your catalog.</p>
          <div className="genre-chips">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                className={`genre-chip ${selectedGenre === genre ? "active" : ""}`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </header>

        {loading ? (
          <SearchSkeletonGrid />
        ) : error ? (
          <div className="page-empty">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="page-empty">No series found in this category.</div>
        ) : (
          <div className="page-grid">
            {filtered.map((item) => (
              <MovieResultCard
                key={item._id || item.name}
                movie={item}
                onSelect={(m) => navigate(m._id ? `/movies/${m._id}` : "/movies")}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Series;
