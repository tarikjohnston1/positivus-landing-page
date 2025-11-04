import React from 'react';

function Services() {
  const services = [
    {
      id: 1,
      title: ['Search engine', 'optimization'],
      bgClass: 'bg-grey',
      illustration: '/images/service-seo.svg',
      linkClass: 'service-link'
    },
    {
      id: 2,
      title: ['Pay-per-click', 'advertising'],
      bgClass: 'bg-green',
      illustration: '/images/service-ppc.svg',
      linkClass: 'service-link',
      labelClass: 'label-white'
    },
    {
      id: 3,
      title: ['Social Media', 'Marketing'],
      bgClass: 'bg-dark',
      illustration: '/images/service-social.svg',
      linkClass: 'service-link service-link-white',
      labelClass: 'label-white'
    },
    {
      id: 4,
      title: ['Email', 'Marketing'],
      bgClass: 'bg-grey',
      illustration: '/images/service-seo.svg',
      linkClass: 'service-link'
    },
    {
      id: 5,
      title: ['Content', 'Creation'],
      bgClass: 'bg-green',
      illustration: '/images/service-content.svg',
      linkClass: 'service-link',
      labelClass: 'label-white'
    },
    {
      id: 6,
      title: ['Analytics and', 'Tracking'],
      bgClass: 'bg-dark',
      illustration: '/images/service-analytics.svg',
      linkClass: 'service-link service-link-white',
      labelClass: 'label-green'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <h2><span className="label-green">Services</span></h2>
          <p className="section-description">
            At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className={`service-card ${service.bgClass}`}>
              <div className="service-content">
                <div className="service-header">
                  <h3>
                    <span className={service.labelClass || 'label-green'}>{service.title[0]}</span>
                    <span className={service.labelClass || 'label-green'}>{service.title[1]}</span>
                  </h3>
                  <a href="#" className={service.linkClass}>
                    <span>Learn more</span>
                    <span className="arrow-icon">
                      <svg width="41" height="41" viewBox="0 0 41 41" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20.5" cy="20.5" r="20.5" fill="currentColor"/>
                        <path d="M11.25 20.5H29.75M29.75 20.5L23.5 14.25M29.75 20.5L23.5 26.75" 
                          stroke={service.bgClass === 'bg-dark' ? '#191A23' : '#B9FF66'} 
                          strokeWidth="2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"/>
                      </svg>
                    </span>
                  </a>
                </div>
                <div className="service-illustration">
                  <img src={service.illustration} alt={`${service.title.join(' ')} Illustration`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;

