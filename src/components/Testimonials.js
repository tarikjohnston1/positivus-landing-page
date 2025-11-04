import React, { useState } from 'react';

function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: "John Smith",
      role: "Marketing Director at XYZ Corp"
    },
    {
      id: 2,
      text: "Positivus has transformed our digital presence completely. Their expertise in SEO and content strategy helped us achieve top rankings for our key terms. The ROI has been incredible and the team is always available to answer questions and provide insights.",
      author: "Sarah Johnson",
      role: "CEO at Tech Innovations"
    },
    {
      id: 3,
      text: "Working with Positivus was one of the best decisions we made for our business. Their social media marketing campaigns generated amazing engagement and converted followers into customers. Professional, creative, and results-driven!",
      author: "Michael Chen",
      role: "Marketing Manager at RetailCo"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2><span className="label-green">Testimonials</span></h2>
          <p className="section-description">
            Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
          </p>
        </div>
        
        <div className="testimonials-container">
          <div className="testimonials-wrapper">
            <div 
              className="testimonials-track" 
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="testimonial-card">
                  <div className="testimonial-bubble">
                    <p>"{testimonial.text}"</p>
                  </div>
                  <p className="testimonial-author">
                    {testimonial.author}<br />
                    {testimonial.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonial-navigation">
            <button 
              className="nav-arrow prev" 
              onClick={prevSlide}
              aria-label="Previous testimonial"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 16L6 10L12 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className="nav-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`nav-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button 
              className="nav-arrow next" 
              onClick={nextSlide}
              aria-label="Next testimonial"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 4L14 10L8 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

