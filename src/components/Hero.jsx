import React from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      className="hero"
      id="home"
      style={{ "--hero-bg": 'url("/csc.jpg")' }}
    >
      <div className="hero-overlay">
        <div className="floating-icons">
          <span>📄</span>
          <span>🏠</span>
          <span>🌐</span>
          <span>📱</span>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            Empowering Every Village with{" "}
            <span className="highlight">Digital India</span>
          </h1>
          <p className="hero-subtitle">
            CSC Karkhel connects you to government services — fast, secure, and at your doorstep.
          </p>

          <div className="cta-group">
            <button className="cta-btn primary" onClick={() => navigate("/schemes")}>
              Explore Schemes
            </button>
            <button className="cta-btn secondary" onClick={() => navigate("/services")}>
              Apply for Services
            </button>
          </div>

          <div className="impact-stats">
            <div><strong>500+</strong> Citizens Served</div>
            <div><strong>100+</strong> Schemes Available</div>
            <div><strong>10+</strong> Services in Your Village</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
