import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/Logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      {/* Logo */}
      <div className="logo-box">
        <Link to="/">
          <img src={logo} alt="EduBridge Logo" />
        </Link>
      </div>

      {/* Hamburger (only mobile) */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menu */}
      <div className={`menu ${open ? "show" : ""}`}>
        <nav className="nav-links">
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/Service" onClick={() => setOpen(false)}>Courses</Link>
          <Link to="/Universities" onClick={() => setOpen(false)}>Universities</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact Us</Link>
        </nav>

        <div className="auth-buttons">
          <Link to="/signup" className="btn-outline" onClick={() => setOpen(false)}>
            Sign Up
          </Link>
          <Link to="/login" className="btn-fill" onClick={() => setOpen(false)}>
            Login
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
