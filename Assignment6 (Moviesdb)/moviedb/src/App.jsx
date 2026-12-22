import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import MoviesPage from "./pages/MoviesPage";
import MovieDetailPage from "./pages/MovieDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<MoviesPage category="popular" />} />
        <Route path="/top-rated" element={<MoviesPage category="top_rated" />} />
        <Route path="/upcoming" element={<MoviesPage category="upcoming" />} />
        <Route path="/search" element={<MoviesPage category="search" />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}