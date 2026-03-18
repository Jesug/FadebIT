import React, { useState } from "react"; 
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import "./Navbar.css";

const Navbar = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <h1 class="logo"><span>FADEB</span><br/> ENGINEERING LIMITED</h1>

        {/* Center Nav Links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["/", "/services", "/blog", "/pricing", "/contact"].map((path, i) => {
            const names = ["Home", "Services", "Blog", "Pricing", "Contact"];
            return (
              <li key={i}>
                <Link
                  to={path}
                  className={pathname === path ? "active" : ""}
                  onClick={() => setMenuOpen(false)}
                >
                  {names[i]}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Request Demo + Menu */}
        <div className="nav-right">
          <Link to="/request-demo" className="demo-btn">
            Request Demo
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
