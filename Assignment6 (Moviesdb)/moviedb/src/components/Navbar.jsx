import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand">
          Movie<span>Db</span>
        </Link>

        <nav className="navbar__links" aria-label="Primary">
          <NavLink to="/" end className={linkClass}>Popular</NavLink>
          <NavLink to="/top-rated" className={linkClass}>Top Rated</NavLink>
          <NavLink to="/upcoming" className={linkClass}>Upcoming</NavLink>
        </nav>

        <form className="navbar__search" onSubmit={handleSubmit} role="search">
          <input
            type="search"
            placeholder="Movie Name"
            aria-label="Search movies"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn">Search</button>
        </form>
      </div>
    </header>
  );
}