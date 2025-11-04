import React from 'react';

function CTABlock({ onQuoteClick }) {
  return (
    <section className="cta-block">
      <div className="container">
        <div className="cta-card">
          <div className="cta-content">
            <h3>Let's make things happen</h3>
            <p>Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.</p>
            <button className="btn-primary" onClick={onQuoteClick}>Get your free proposal</button>
          </div>
          <div className="cta-illustration">
            <img src="/images/cta-illustration.svg" alt="Get Your Free Proposal" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTABlock;

