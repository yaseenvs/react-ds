import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import titlecard from "../assets/title.png";
import Sidebar from "../components/Sidebar";
import MovieCard from "../components/MovieCard";
import "./home.css";

function Home() {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/movies")
      .then((res) => setMovies(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (movies.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % movies.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [movies.length, isPaused]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  const currentMovie = movies[activeIndex];
  const heroBg =
    currentMovie?.cover && currentMovie.cover !== "nil"
      ? currentMovie.cover
      : currentMovie?.poster;

  return (
    <div className="netflix">
      <Sidebar active="home" />

      <div className="main">
        <button type="button" className="logout-btn" onClick={handleLogout}>
          Log Out
        </button>

        {currentMovie ? (
          <div
            className="det carousel-hero"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={
              heroBg
                ? {
                    backgroundImage: `linear-gradient(to top, #000 5%, rgba(0,0,0,0.4) 55%, rgba(0,0,0,0.6)), linear-gradient(to right, rgba(0,0,0,0.9) 20%, transparent 75%), url("${heroBg}")`,
                  }
                : undefined
            }
          >
            <div className="carousel-content">
              {currentMovie.genre && (
                <span className="carousel-genre">{currentMovie.genre.trim()}</span>
              )}
              <h1 className="carousel-title">{currentMovie.name}</h1>
              {currentMovie.desc && <p className="carousel-desc">{currentMovie.desc}</p>}
              <div className="hero-button">
                <button
                  type="button"
                  className="b1"
                  onClick={() => navigate(`/movies/${currentMovie._id}`)}
                >
                  Play
                </button>
                {currentMovie.video && (
                  <button
                    type="button"
                    className="b2"
                    onClick={() =>
                      window.open(currentMovie.video, "_blank", "noopener,noreferrer")
                    }
                  >
                    Watch Trailer
                  </button>
                )}
              </div>
            </div>

            {movies.length > 1 && (
              <>
                <button
                  type="button"
                  className="carousel-arrow left"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + movies.length) % movies.length)
                  }
                  aria-label="Previous movie"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="carousel-arrow right"
                  onClick={() => setActiveIndex((activeIndex + 1) % movies.length)}
                  aria-label="Next movie"
                >
                  ›
                </button>
                <div className="carousel-dots">
                  {movies.map((m, idx) => (
                    <button
                      key={m._id || idx}
                      type="button"
                      className={`carousel-dot ${idx === activeIndex ? "active" : ""}`}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="det">
            <img src={titlecard} alt="titlecard" />
            <p>Rating : 8/10</p>
            <p>2M Streams</p>
            <div className="hero-button">
              <button type="button" className="b1">Play</button>
              <button type="button" className="b2">Watch Trailer</button>
            </div>
          </div>
        )}

        <div className="scroll-sec">
          <MovieCard movies={movies} />
        </div>
      </div>
    </div>
  );
}

export default Home;
