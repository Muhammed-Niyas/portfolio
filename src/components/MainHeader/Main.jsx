import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMoon,
  faSun,
  faBars,
  faTimes,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import "./Main.css";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Resume", href: "#resume" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  // Load saved theme
  useEffect(() => {
    const savedMode = localStorage.getItem("theme");
    if (savedMode === "dark") {
      setIsDarkMode(true);
      document.body.classList.add("dark-mode");
    }
  }, []);

  // Track scroll for floating navbar elevation and active section highlight
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      let current = "#home";
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (el && el.offsetTop <= scrollPos) {
          current = item.href;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.body.classList.toggle("dark-mode", newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  const handleNavClick = () => {
    setIsDrawerOpen(false);
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="header-pill">
          <a href="#home" className="header-brand" aria-label="Muhammed Niyas Home">
            <span className="brand-dot" aria-hidden="true" />
            <span className="logo-text">NIYAS</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeSection === item.href ? "active" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a href="#contact" className="header-cta">
              <span>Let&apos;s Talk</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="cta-icon" />
            </a>

            <button
              type="button"
              className="icon-btn dark-mode-toggle"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggleDarkMode}
            >
              <FontAwesomeIcon icon={isDarkMode ? faSun : faMoon} />
            </button>

            <button
              type="button"
              className="icon-btn menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={isDrawerOpen}
              onClick={() => setIsDrawerOpen((prev) => !prev)}
            >
              <FontAwesomeIcon icon={isDrawerOpen ? faTimes : faBars} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`drawer-backdrop ${isDrawerOpen ? "open" : ""}`}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Slide-Over Drawer */}
      <nav
        className={`mobile-drawer ${isDrawerOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
      >
        <div className="drawer-header">
          <span className="logo-text">NIYAS</span>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close navigation menu"
            onClick={() => setIsDrawerOpen(false)}
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>

        <ul className="drawer-menu">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={activeSection === item.href ? "active" : ""}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#footer" onClick={handleNavClick}>
              Connect
            </a>
          </li>
        </ul>

        <div className="drawer-footer">
          <a
            href="/Muhammed Niyas P.pdf"
            download="Muhammed Niyas P.pdf"
            className="drawer-resume-btn"
            onClick={handleNavClick}
          >
            Download Resume
          </a>
        </div>
      </nav>
    </>
  );
};

export default Header;
