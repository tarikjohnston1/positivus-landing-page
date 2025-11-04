import React, { useState } from 'react';

function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      number: '01',
      title: 'Consultation',
      content: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'
    },
    {
      id: 2,
      number: '02',
      title: 'Research and Strategy Development',
      content: 'Our team conducts in-depth research into your industry, competitors, and target market. We analyze current trends, identify opportunities, and develop a comprehensive digital marketing strategy tailored to achieve your specific business objectives and maximize ROI.'
    },
    {
      id: 3,
      number: '03',
      title: 'Implementation',
      content: 'With the strategy in place, we execute the plan across all agreed channels. Our specialists work collaboratively to launch campaigns, optimize your website, create compelling content, and establish your brand presence across digital platforms to drive meaningful results.'
    },
    {
      id: 4,
      number: '04',
      title: 'Monitoring and Optimization',
      content: 'We continuously track campaign performance using advanced analytics tools. By monitoring key metrics and user behavior, we identify what works and what needs adjustment, making data-driven optimizations to improve performance and ensure your marketing budget delivers maximum impact.'
    },
    {
      id: 5,
      number: '05',
      title: 'Reporting and Communication',
      content: 'Transparency is key to our process. We provide regular detailed reports that break down campaign performance, key metrics, and insights in clear, understandable terms. Our team is always available to discuss results, answer questions, and adjust strategies based on your feedback.'
    },
    {
      id: 6,
      number: '06',
      title: 'Continual Improvement',
      content: 'Digital marketing is an ongoing process. We stay ahead of industry trends, test new approaches, and continuously refine strategies based on performance data and evolving best practices. Our commitment is to consistently improve results and help your business grow over the long term.'
    }
  ];

  const toggleStep = (index) => {
    setActiveStep(activeStep === index ? -1 : index);
  };

  return (
    <section className="process">
      <div className="container">
        <div className="section-header">
          <h2><span className="label-green">Our Working Process</span></h2>
          <p className="section-description">Step-by-Step Guide to Achieving Your Business Goals</p>
        </div>
        
        <div className="process-steps">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={`process-step ${activeStep === index ? 'active' : ''}`}
            >
              <div className="step-header" onClick={() => toggleStep(index)}>
                <div className="step-label">
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                </div>
                <button className="toggle-btn">
                  <img 
                    src="/images/components/icon-minus.svg" 
                    alt="Collapse" 
                    className="icon-minus"
                    style={{ display: activeStep === index ? 'block' : 'none' }}
                  />
                  <img 
                    src="/images/components/icon-plus.svg" 
                    alt="Expand" 
                    className="icon-plus"
                    style={{ display: activeStep === index ? 'none' : 'block' }}
                  />
                </button>
              </div>
              {activeStep === index && step.content && (
                <>
                  <div className="step-divider"></div>
                  <div className="step-content">
                    <p>{step.content}</p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;

