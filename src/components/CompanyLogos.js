import React from 'react';

function CompanyLogos() {
  return (
    <section className="company-logos">
      <div className="container">
        <div className="logos-wrapper">
          <img 
            src="/images/company-logos.svg" 
            alt="Trusted by Amazon, Dribbble, HubSpot, Notion, Netflix, and Zoom" 
            className="logos-image" 
          />
        </div>
      </div>
    </section>
  );
}

export default CompanyLogos;

