import { useNavigate } from "react-router-dom";
import searchIcon from "../assets/magnifying-glass.svg";
import homeIcon from "../assets/house.svg";
import movieIcon from "../assets/film-slate.svg";
import tvIcon from "../assets/television-simple.svg";
import trendIcon from "../assets/trend-up.svg";
import addIcon from "../assets/plus.svg";
import logo from "../assets/logo.png";

const NAV_ITEMS = [
  { id: "search", path: "/search", icon: searchIcon, label: "Search" },
  { id: "home", path: "/home", icon: homeIcon, label: "Home" },
  { id: "movies", path: "/movies", icon: movieIcon, label: "Movies" },
  { id: "series", path: "/series", icon: tvIcon, label: "TV Series" },
  { id: "trending", path: "/trending", icon: trendIcon, label: "Trending" },
  { id: "playlist", path: "/playlist", icon: addIcon, label: "Playlist" },
];

function Sidebar({ active }) {
  const navigate = useNavigate();

  return (
    <aside className="movies-sidebar" aria-label="Primary navigation">
      <div className="movies-logo" onClick={() => navigate("/home")} role="button" tabIndex={0}>
        <img src={logo} alt="Logo" />
      </div>

      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`movies-nav-btn ${active === item.id ? "active" : ""}`}
          onClick={() => navigate(item.path)}
          title={item.label}
          aria-label={item.label}
        >
          <img src={item.icon} alt={item.label} />
        </button>
      ))}
    </aside>
  );
}

export default Sidebar;
