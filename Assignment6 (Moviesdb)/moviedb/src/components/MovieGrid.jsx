import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, loading }) {
  if (loading) {
    return (
      <div className="grid" aria-busy="true" aria-label="Loading movies">
        {Array.from({ length: 20 }, (_, i) => (
          <div className="card card--skeleton" key={i}>
            <div className="card__poster skeleton" />
            <div className="skeleton skeleton--line" />
            <div className="skeleton skeleton--line short" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid">
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  );
}