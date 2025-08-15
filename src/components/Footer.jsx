import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Quick Links */}
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/schemes">Schemes</Link>
          <a href="#objectives">Objectives</a>
          <a href="#mission">Mission</a>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Social Media */}
        <div className="social-icons">
          <a href="#"><i className="fab fa-facebook"></i></a>
          <a href="#"><i className="fab fa-whatsapp"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
        </div>

        {/* Copyright */}
        <p>© 2024 CSC Karkhel. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
