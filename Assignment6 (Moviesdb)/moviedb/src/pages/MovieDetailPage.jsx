import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchMovieDetail } from "../features/detail/detailSlice";
import { imageUrl } from "../api/tmdb";
import CastCard from "../components/CastCard";
import StateMessage from "../components/StateMessage";

const MAX_CAST = 18;

const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "TBA";

export default function MovieDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { movie, cast, status, error } = useSelector((s) => s.detail);

  useEffect(() => {
    const request = dispatch(fetchMovieDetail(id));
    window.scrollTo({ top: 0 });
    return () => request.abort();
  }, [dispatch, id]);

  useEffect(() => {
    if (movie) document.title = `${movie.title} – MovieDb`;
  }, [movie]);

  if (status === "failed") {
    return (
      <main className="container">
        <StateMessage
          title="Couldn't load this movie"
          message={error}
          onRetry={() => dispatch(fetchMovieDetail(id))}
        />
      </main>
    );
  }

  if (!movie) {
    return (
      <main className="container">
        <div className="skeleton detail-skeleton" aria-busy="true" />
      </main>
    );
  }

  const backdrop = imageUrl(movie.backdrop_path, "w1280");
  const poster = imageUrl(movie.poster_path, "w342");

  return (
    <main className="container">
      <Link to={-1} className="back-link">← Back</Link>

      <section
        className="hero"
        style={backdrop ? { "--backdrop": `url(${backdrop})` } : undefined}
      >
        <div className="hero__content">
          <div className="hero__poster">
            {poster ? (
              <img src={poster} alt={`${movie.title} poster`} />
            ) : (
              <div className="card__noimg">No Image</div>
            )}
          </div>

          <div className="hero__info">
            <h1>{movie.title}</h1>
            {movie.tagline && <p className="hero__tagline">{movie.tagline}</p>}
            <p className="hero__rating">
              Rating : {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
            </p>

            <div className="hero__meta">
              {movie.runtime > 0 && <span className="pill">{movie.runtime} min</span>}
              {movie.genres?.map((g) => (
                <span key={g.id} className="genre">{g.name}</span>
              ))}
            </div>

            <p className="hero__date">Release Date : {formatDate(movie.release_date)}</p>

            <h2>Overview</h2>
            <p className="hero__overview">
              {movie.overview || "No overview available."}
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="section-title">Cast</h2>
        {cast.length === 0 ? (
          <p className="muted">Cast information is not available.</p>
        ) : (
          <div className="cast-grid">
            {cast.slice(0, MAX_CAST).map((p) => (
              <CastCard key={p.credit_id} person={p} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}