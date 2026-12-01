import { useNavigate } from "react-router-dom";
import './moviecard.css'
function MovieCard({movies = []}) {
  const navigate = useNavigate();

  return (
    <>
    <h1 className="new">Trending</h1>
    
      <div className="list">
        {movies.map((item)=>(
          <img
            key={item._id || item.id || item.name}
            src={item.poster}
            alt={item.name || ""}
            style={{ cursor: item._id ? "pointer" : "default" }}
            onClick={() => {
              if (item._id) {
                navigate(`/movies/${item._id}`);
              }
            }}
          />
        ))}
          
          
       </div>
    </>
  )
}

export default MovieCard