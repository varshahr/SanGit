import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaSearch, FaMusic, FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === "Enter" && query.trim()) {
      navigate(`/explore?search=${encodeURIComponent(query.trim())}`);
      setQuery("");
    }
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <NavLink to="/" className="logo">
        <FaMusic />
        <span>SanGit</span>
      </NavLink>

      {/* Navigation */}
      <ul className="nav-links">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/explore">Explore</NavLink>
        </li>

        <li>
          <NavLink to="/library">Library</NavLink>
        </li>

        <li>
          <NavLink to="/chordify">Chordify</NavLink>
        </li>
      </ul>

      {/* Right Section */}
      <div className="right-section">
        <div className="search-container">
          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search songs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>

        <NavLink
          to="/login"
          className="profile-btn"
          title="Profile"
        >
          <FaUserCircle />
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;