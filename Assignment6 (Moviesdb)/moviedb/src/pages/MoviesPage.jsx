import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchMovies } from "../features/movies/moviesSlice";
import MovieGrid from "../components/MovieGrid";
import Pagination from "../components/Pagination";
import StateMessage from "../components/StateMessage";

const TITLES = {
  popular: "Popular Movies",
  top_rated: "Top Rated Movies",
  upcoming: "Upcoming Movies",
};

export default function MoviesPage({ category }) {
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();
  const { items, totalPages, totalResults, status, error } = useSelector(
    (s) => s.movies
  );

  const page = Math.max(1, Number(params.get("page")) || 1);
  const query = (params.get("q") || "").trim();
  const isSearch = category === "search";
  const canFetch = !isSearch || query.length > 0;

  const load = useCallback(
    () => dispatch(fetchMovies({ category, page, query })),
    [dispatch, category, page, query]
  );

  useEffect(() => {
    if (!canFetch) return;
    const request = load();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return () => request.abort(); // cancel stale requests on fast navigation
  }, [load, canFetch]);

  useEffect(() => {
    document.title = isSearch
      ? query ? `“${query}” – MovieDb` : "Search – MovieDb"
      : `${TITLES[category]} – MovieDb`;
  }, [category, isSearch, query]);

  const handlePageChange = (next) => {
    setParams((prev) => {
      const p = new URLSearchParams(prev);
      p.set("page", String(next));
      return p;
    });
  };

  if (!canFetch) {
    return (
      <main className="container">
        <StateMessage
          title="Search for a movie"
          message="Type a movie name in the search bar above."
        />
      </main>
    );
  }

  const heading = isSearch ? `Results for “${query}”` : TITLES[category];
  const loading = status === "loading" || status === "idle";

  return (
    <main className="container">
      <div className="page-head">
        <h1>{heading}</h1>
        {status === "succeeded" && isSearch && (
          <span className="muted">{totalResults.toLocaleString()} found</span>
        )}
      </div>

      {status === "failed" ? (
        <StateMessage title="Couldn't load movies" message={error} onRetry={load} />
      ) : status === "succeeded" && items.length === 0 ? (
        <StateMessage
          title="No movies found"
          message="Try a different title or check the spelling."
        />
      ) : (
        <>
          <MovieGrid movies={items} loading={loading} />
          {!loading && (
            <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
          )}
        </>
      )}
    </main>
  );
}