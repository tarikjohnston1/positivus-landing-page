import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    inquiryType: 'quote',
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email.trim()) {
      alert('Email is required.');
      return;
    }
    
    if (!formData.email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }
    
    if (!formData.message.trim()) {
      alert('Message is required.');
      return;
    }
    
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      inquiryType: 'quote',
      name: '',
      email: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <h2><span className="label-green">Contact Us</span></h2>
          <p className="section-description">Connect with Us: Let's Discuss Your Digital Marketing Needs</p>
        </div>
        
        <div className="contact-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="radio-group">
              <label className="radio-option">
                <input 
                  type="radio" 
                  name="inquiryType" 
                  value="say-hi"
                  checked={formData.inquiryType === 'say-hi'}
                  onChange={handleChange}
                />
                <span>Say Hi</span>
              </label>
              <label className="radio-option checked">
                <input 
                  type="radio" 
                  name="inquiryType" 
                  value="quote"
                  checked={formData.inquiryType === 'quote'}
                  onChange={handleChange}
                />
                <span>Get a Quote</span>
              </label>
            </div>

            <div className="form-fields">
              <div className="form-group">
                <label>Name</label>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Email*</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Message*</label>
                <textarea 
                  name="message"
                  placeholder="Message" 
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>

            <button type="submit" className="btn-primary">Send Message</button>
          </form>

          <div className="contact-illustration">
            <img src="/images/contact-illustration.svg" alt="Contact Us" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

