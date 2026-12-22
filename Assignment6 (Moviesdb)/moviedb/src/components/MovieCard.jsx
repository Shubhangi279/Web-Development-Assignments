import { Link } from "react-router-dom";
import { imageUrl } from "../api/tmdb";

export default function MovieCard({ movie }) {
  const poster = imageUrl(movie.poster_path, "w342");
  const poster2x = imageUrl(movie.poster_path, "w500");

  return (
    <Link to={`/movie/${movie.id}`} className="card" title={movie.title}>
      <div className="card__poster">
        {poster ? (
          <img
            src={poster}
            srcSet={`${poster} 1x, ${poster2x} 2x`}
            alt={`${movie.title} poster`}
            loading="lazy"
          />
        ) : (
          <div className="card__noimg">No Image</div>
        )}
      </div>
      <h3 className="card__title">{movie.title}</h3>
      <p className="card__rating">
        Rating: {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
      </p>
    </Link>
  );
}