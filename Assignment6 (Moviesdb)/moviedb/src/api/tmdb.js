const BASE_URL = "https://api.themoviedb.org/3";
export const IMG_BASE = "https://image.tmdb.org/t/p";

// Falls back to the key from the assignment so the sandbox works out of the box.
const API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || "c45a857c193f6302f2b5061c3b85e743";

async function request(path, params = {}, signal) {
  const url = new URL(`${BASE_URL}${path}`);
  url.search = new URLSearchParams({
    api_key: API_KEY,
    language: "en-US",
    ...params,
  }).toString();

  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`Request failed (${res.status}). Please try again.`);
  }
  return res.json();
}

// category: "popular" | "top_rated" | "upcoming"
export const getMovies = (category, page, signal) =>
  request(`/movie/${category}`, { page }, signal);

export const searchMovies = (query, page, signal) =>
  request("/search/movie", { query, page }, signal);

export const getMovieDetail = (id, signal) => request(`/movie/${id}`, {}, signal);

export const getMovieCast = (id, signal) =>
  request(`/movie/${id}/credits`, {}, signal);

export const imageUrl = (path, size = "w500") =>
  path ? `${IMG_BASE}/${size}${path}` : null;