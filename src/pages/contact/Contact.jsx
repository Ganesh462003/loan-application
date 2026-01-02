import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    loanType: 'general'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real app, handle API call here
    console.log('Contact form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      loanType: 'general'
    });
  };

  const contactInfo = [
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Head Office',
      details: ['123 Financial District', 'Mumbai, Maharashtra 400001', 'India'],
      color: '#667eea'
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone Numbers',
      details: ['+91 22 1234 5678', '+91 98765 43210 (24x7)'],
      color: '#4CAF50'
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email Address',
      details: ['info@loanpro.com', 'support@loanpro.com', 'careers@loanpro.com'],
      color: '#FF9800'
    },
    {
      icon: 'fas fa-clock',
      title: 'Working Hours',
      details: ['Monday - Friday: 9:00 AM - 7:00 PM', 'Saturday: 10:00 AM - 5:00 PM', 'Sunday: Emergency Support Only'],
      color: '#764ba2'
    }
  ];

  const faqs = [
    {
      question: 'How long does it take to get a response?',
      answer: 'We respond to all queries within 24 hours during business days.'
    },
    {
      question: 'Do you have physical branches?',
      answer: 'Yes, we have branches in major cities across India. Find the nearest one using our branch locator.'
    },
    {
      question: 'Can I apply for a loan via phone?',
      answer: 'Yes, call our toll-free number and our executives will guide you through the application process.'
    },
    {
      question: 'What documents do I need for loan consultation?',
      answer: 'Bring your ID proof, address proof, and income documents for a detailed consultation.'
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Get in <span className="highlight">Touch</span></h1>
          <p className="hero-subtitle">We're here to help with all your financial needs</p>
          <p className="hero-description">
            Have questions about loans? Need assistance with your application? 
            Our team is ready to provide personalized support.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="contact-info-section">
        <div className="container">
          <div className="info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="info-card">
                <div className="info-icon" style={{ backgroundColor: info.color }}>
                  <i className={info.icon}></i>
                </div>
                <h3>{info.title}</h3>
                <div className="info-details">
                  {info.details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-wrapper">
            <div className="form-container">
              <h2>Send us a Message</h2>
              <p className="form-subtitle">Fill out the form below and we'll get back to you soon</p>
              
              {isSubmitted && (
                <div className="success-message">
                  <i className="fas fa-check-circle"></i>
                  <span>Thank you! Your message has been sent successfully.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="loanType">Loan Type Interested In</label>
                  <select
                    id="loanType"
                    name="loanType"
                    value={formData.loanType}
                    onChange={handleChange}
                  >
                    <option value="general">General Inquiry</option>
                    <option value="personal">Personal Loan</option>
                    <option value="home">Home Loan</option>
                    <option value="business">Business Loan</option>
                    <option value="education">Education Loan</option>
                    <option value="vehicle">Vehicle Loan</option>
                    <option value="gold">Gold Loan</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please describe your requirements..."
                    rows="5"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  <i className="fas fa-paper-plane"></i>
                  Send Message
                </button>
              </form>
            </div>

            <div className="map-container">
              <h2>Visit Our Office</h2>
              <div className="map-placeholder">
                <div className="map-image">
                  <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Office Location" />
                  <div className="map-overlay">
                    <div className="overlay-content">
                      <h3>LoanPro Headquarters</h3>
                      <p><i className="fas fa-map-marker-alt"></i> 123 Financial District, Mumbai</p>
                      <p><i className="fas fa-phone"></i> +91 22 1234 5678</p>
                      <p><i className="fas fa-clock"></i> Mon-Fri: 9AM-7PM</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="branch-info">
                <h3>Other Major Branches</h3>
                <div className="branches">
                  <div className="branch">
                    <h4>Delhi</h4>
                    <p>Connaught Place, New Delhi</p>
                    <p>+91 11 2345 6789</p>
                  </div>
                  <div className="branch">
                    <h4>Bangalore</h4>
                    <p>MG Road, Bangalore</p>
                    <p>+91 80 3456 7890</p>
                  </div>
                  <div className="branch">
                    <h4>Chennai</h4>
                    <p>Anna Salai, Chennai</p>
                    <p>+91 44 4567 8901</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question">
                  <i className="fas fa-question-circle"></i>
                  <h3>{faq.question}</h3>
                </div>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="contact-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Need Immediate Assistance?</h2>
            <p>Call our 24/7 customer support for urgent queries</p>
            <div className="cta-contact">
              <div className="contact-number">
                <i className="fas fa-phone-alt"></i>
                <div className="number-info">
                  <span className="label">Toll-Free Number</span>
                  <span className="number">1800-123-4567</span>
                </div>
              </div>
              <div className="contact-email">
                <i className="fas fa-envelope"></i>
                <div className="email-info">
                  <span className="label">Emergency Email</span>
                  <span className="email">emergency@loanpro.com</span>
                </div>
              </div>
            </div>
            <div className="social-links">
              <h3>Follow Us</h3>
              <div className="social-icons">
                <a href="#facebook" className="social-icon">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#twitter" className="social-icon">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#linkedin" className="social-icon">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#instagram" className="social-icon">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#youtube" className="social-icon">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;