import React from 'react';

function Hero({ onQuoteClick }) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Navigating the digital landscape for success</h1>
            <p>Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.</p>
            <button className="btn-primary" onClick={onQuoteClick}>Book a consultation</button>
          </div>
          <div className="hero-illustration">
            <img src="/images/hero-illustration.svg" alt="Digital Marketing Illustration" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

