import React from 'react';

function CaseStudies() {
  const caseStudies = [
    {
      id: 1,
      text: "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales."
    },
    {
      id: 2,
      text: "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic."
    },
    {
      id: 3,
      text: "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales."
    }
  ];

  return (
    <section className="case-studies" id="use-cases">
      <div className="container">
        <div className="section-header">
          <h2><span className="label-green">Case Studies</span></h2>
          <p className="section-description">
            Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies
          </p>
        </div>
        
        <div className="case-studies-container">
          {caseStudies.map((study, index) => (
            <React.Fragment key={study.id}>
              <div className="case-study">
                <p>{study.text}</p>
                <a href="#" className="case-link">Learn more →</a>
              </div>
              {index < caseStudies.length - 1 && <div className="divider"></div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;

