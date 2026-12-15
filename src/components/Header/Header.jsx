import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faDownload, faCode } from "@fortawesome/free-solid-svg-icons";
import "./Header.css";

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-glow" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badges">
            <span className="availability-pill">
              <span className="pulse-dot" aria-hidden="true" />
              Available for projects
            </span>
          </div>

          <div className="hero-subtitle">WEB DEVELOPER</div>

          <h1 className="hero-name">
            Muhammed
            <span className="hero-name-accent">Niyas</span>
          </h1>

          <p className="hero-description">
            Crafting fast, responsive, and user-centered web applications with
            clean architecture and thoughtful interface design.
          </p>

          <div className="hero-cta-group">
            <a href="#projects" className="hero-btn hero-btn-primary">
              <span>Explore Projects</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
            <a
              href="/Muhammed Niyas P.pdf"
              download="Muhammed Niyas P.pdf"
              className="hero-btn hero-btn-secondary"
            >
              <FontAwesomeIcon icon={faDownload} />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-portrait-card">
            <div className="portrait-backdrop" aria-hidden="true" />
            <img
              src="/Niyas_file_-_Copy-removebg-preview (2).png"
              alt="Muhammed Niyas portrait"
              className="hero-image"
            />
            <div className="floating-role-card">
              <span className="role-icon">
                <FontAwesomeIcon icon={faCode} />
              </span>
              <div className="role-meta">
                <span className="role-title">Full-Stack Focus</span>
                <span className="role-sub">React · Node · Modern UI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
