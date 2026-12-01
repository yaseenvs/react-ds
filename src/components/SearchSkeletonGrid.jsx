function SearchSkeletonGrid() {
  return (
    <div className="search-grid" aria-busy="true" aria-label="Loading search results">
      {Array.from({ length: 8 }).map((_, idx) => (
        <div key={idx} className="search-skeleton-card">
          <div className="search-skeleton-poster" />
          <div className="search-skeleton-line short" />
          <div className="search-skeleton-line" />
        </div>
      ))}
    </div>
  );
}

export default SearchSkeletonGrid;
