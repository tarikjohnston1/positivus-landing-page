import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ onQuoteClick }) {
  const location = useLocation();
  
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
          <Link to="/" className="logo">
            <img src="/images/logo.svg" alt="Positivus Logo" className="logo-image" />
          </Link>
          <ul className="nav-links">
            <li><Link to="/about">About us</Link></li>
            <li>
              {location.pathname === '/' ? (
                <a href="#services" onClick={(e) => scrollToSection(e, 'services')}>Services</a>
              ) : (
                <Link to="/#services">Services</Link>
              )}
            </li>
            <li><a href="#use-cases">Use Cases</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
          <button className="btn-secondary" onClick={onQuoteClick}>Request a quote</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

