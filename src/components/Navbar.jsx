import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Text Logo with Different Colors */}
<NavLink to="/" className="logo" onClick={() => setIsOpen(false)}>
  <span className="logo-text">
    <span className="logo-csc">CSC</span>
    <span className="logo-karkhel">  Karkhel</span>
  </span>
</NavLink>
        {/* Links */}
        <div className={`nav-links ${isOpen ? "active" : ""}`}>
          <NavLink exact="true" to="/" activeclassname="active" onClick={() => setIsOpen(false)}>Home</NavLink>
          <NavLink to="/schemes" activeclassname="active" onClick={() => setIsOpen(false)}>Schemes</NavLink>
          <a href="#objectives" onClick={() => setIsOpen(false)}>Objectives</a>
          <a href="#mission" onClick={() => setIsOpen(false)}>Mission</a>
          <NavLink to="/contact" activeclassname="active" onClick={() => setIsOpen(false)}>Contact</NavLink>
        </div>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
