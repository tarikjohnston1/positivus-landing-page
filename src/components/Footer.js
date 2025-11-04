import React, { useState } from 'react';

function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      alert('Please enter your email address.');
      return;
    }
    
    if (!email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }
    
    alert('Thank you for subscribing to our newsletter!');
    setEmail('');
  };

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="logo">
                <img src="/images/logo.svg" alt="Positivus Logo" className="logo-image logo-light" />
              </div>
            </div>
            
            <nav className="footer-nav">
              <a href="#about" onClick={(e) => scrollToSection(e, 'about')}>About us</a>
              <a href="#services" onClick={(e) => scrollToSection(e, 'services')}>Services</a>
              <a href="#use-cases" onClick={(e) => scrollToSection(e, 'use-cases')}>Use Cases</a>
              <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')}>Pricing</a>
              <a href="#blog" onClick={(e) => scrollToSection(e, 'blog')}>Blog</a>
            </nav>

            <div className="footer-social">
              <a href="#" className="social-link">in</a>
              <a href="#" className="social-link">f</a>
              <a href="#" className="social-link">tw</a>
            </div>
          </div>

          <div className="footer-contact">
            <div className="contact-info">
              <h4><span className="label-green">Contact us:</span></h4>
              <p>Email: info@positivus.com</p>
              <p>Phone: 555-567-8901</p>
              <p>Address: 1234 Main St<br />Moonstone City, Stardust State 12345</p>
            </div>

            <form className="newsletter" onSubmit={handleNewsletterSubmit}>
              <input 
                type="email" 
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn-tertiary">Subscribe to news</button>
            </form>
          </div>

          <div className="footer-bottom">
            <div className="footer-divider"></div>
            <div className="footer-legal">
              <p>© 2023 Positivus. All Rights Reserved.</p>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

