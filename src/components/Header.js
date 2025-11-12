import React, { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <a href="#" className="logo">
        Amith Medisetty
      </a>
      <nav className={`nav-menu ${isMenuOpen ? "open" : ""}`}>
        <a href="#home" className="nav-link">
          Home
        </a>
        <a href="#about" className="nav-link">
          About
        </a>
        <a href="#skills" className="nav-link">
          Skills
        </a>
        <a href="#profile" className="nav-link">
          Profile
        </a>
        <a href="#projects" className="nav-link">
          Projects
        </a>
        <a href="#contact" className="nav-link">
          Contact
        </a>
      </nav>
      <div className="hamburger-menu" onClick={toggleMenu}>
        {isMenuOpen ? (
          <i className="bx bx-x close-menu"></i>
        ) : (
          <i className="bx bx-menu open-menu"></i>
        )}
      </div>
    </header>
  );
};

export default Header;
