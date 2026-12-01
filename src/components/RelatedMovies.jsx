import MovieGrid from "./MovieGrid";

function RelatedMovies({ movies = [], loading = false }) {
  if (loading || movies.length === 0) {
    return null;
  }

  return (
    <section className="details-section">
      <h2 className="details-section-title">More Like This</h2>
      <MovieGrid movies={movies} />
    </section>
  );
}

export default RelatedMovies;
