import React from 'react';

function Navbar({ onQuoteClick }) {
  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-content">
          <div className="logo">
            <img src="/images/logo.svg" alt="Positivus Logo" className="logo-image" />
          </div>
          <ul className="nav-links">
            <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')}>About us</a></li>
            <li><a href="#services" onClick={(e) => scrollToSection(e, 'services')}>Services</a></li>
            <li><a href="#use-cases" onClick={(e) => scrollToSection(e, 'use-cases')}>Use Cases</a></li>
            <li><a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')}>Pricing</a></li>
            <li><a href="#blog" onClick={(e) => scrollToSection(e, 'blog')}>Blog</a></li>
          </ul>
          <button className="btn-secondary" onClick={onQuoteClick}>Request a quote</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

