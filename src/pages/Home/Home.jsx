import React, { useState } from 'react';
import './Home.css';
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [loanAmount, setLoanAmount] = useState(25000);
  const [loanTerm, setLoanTerm] = useState(36);
  const [loanPurpose, setLoanPurpose] = useState('home-improvement');
  const [activeTab, setActiveTab] = useState('personal');
  const navigate = useNavigate();


  const loanPurposes = [
    { id: 'home-improvement', name: 'Home Improvement', icon: '🏠' },
    { id: 'debt-consolidation', name: 'Debt Consolidation', icon: '💰' },
    { id: 'education', name: 'Education', icon: '🎓' },
    { id: 'medical', name: 'Medical', icon: '🏥' },
    { id: 'business', name: 'Business', icon: '💼' },
    { id: 'auto', name: 'Auto Purchase', icon: '🚗' },
    { id: 'wedding', name: 'Wedding', icon: '💒' },
    { id: 'vacation', name: 'Vacation', icon: '✈️' },
    { id: 'emergency', name: 'Emergency', icon: '🚨' }
  ];

  const loanTypes = [
    {
      id: 'personal',
      name: 'Personal Loans',
      description: 'Flexible loans for any personal need',
      features: ['No collateral required', 'Fast approval', 'Competitive rates'],
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'home',
      name: 'Home Equity Loans',
      description: 'Borrow against your home equity',
      features: ['Lower interest rates', 'Tax deductible interest', 'Long repayment terms'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'auto',
      name: 'Auto Loans',
      description: 'Finance your new or used vehicle',
      features: ['New & used vehicles', 'Competitive APRs', 'Quick approval'],
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'student',
      name: 'Student Loans',
      description: 'Invest in your education',
      features: ['Federal & private options', 'Deferred payments', 'Grace periods'],
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'business',
      name: 'Business Loans',
      description: 'Grow your business with capital',
      features: ['Startup financing', 'Equipment loans', 'Working capital'],
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'medical',
      name: 'Medical Loans',
      description: 'Cover healthcare expenses',
      features: ['Emergency procedures', 'Elective treatments', 'Dental work'],
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Homeowner',
      content: 'QuickLoanPro helped me renovate my kitchen when I needed it most. The process was seamless and the rates were unbeatable!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      name: 'Michael Chen',
      role: 'Small Business Owner',
      content: 'As a small business owner, getting capital quickly is crucial. Their business loan helped me expand my operations.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      name: 'Jessica Williams',
      role: 'Recent Graduate',
      content: 'The student loan refinancing options saved me hundreds per month. Highly recommend for anyone with student debt.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    }
  ];

  const faqs = [
    {
      question: 'What credit score do I need to qualify?',
      answer: 'We consider applicants with credit scores starting from 580. Higher scores may qualify for better rates.'
    },
    {
      question: 'How long does the approval process take?',
      answer: 'Most applicants receive a decision within minutes, with funding available in 1-3 business days after approval.'
    },
    {
      question: 'Are there any prepayment penalties?',
      answer: 'No, you can pay off your loan early at any time without any additional fees or penalties.'
    },
    {
      question: 'What documents do I need to apply?',
      answer: 'Typically, you\'ll need proof of income, government-issued ID, and bank account information.'
    }
  ];

  const calculateMonthlyPayment = () => {
    const annualRate = 0.07;
    const monthlyRate = annualRate / 12;
    const numerator = monthlyRate * Math.pow(1 + monthlyRate, loanTerm);
    const denominator = Math.pow(1 + monthlyRate, loanTerm) - 1;
    const payment = loanAmount * (numerator / denominator);
    return payment.toFixed(2);
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <div className="loan-app">
      <section className="hero-section" id="home">
        <div className="container">
          <div className="hero-content">
            <div className="logo">
              <h1>QuickLoan<span>Pro</span></h1>
              <p className="tagline">Your trusted financial partner since 2010</p>
            </div>
            <h2>Smart Financing Solutions for Every Goal</h2>
            <p className="hero-description">Get the funds you need with competitive rates and flexible terms. Whether it's for personal needs, education, or business growth, we've got you covered.</p>
            <div className="hero-buttons">
              <button
                className="btn btn-primary btn-large"
                onClick={() => navigate("/apply-loan")}
              >
                <span className="btn-icon">📝</span>
                Apply Now
              </button>
              <a href="tel:8897234972" className="btn btn-outline btn-large">
                <span className="btn-icon">📞</span>
                Speak with an Advisor
              </a>
              {/* <button
                className="btn btn-outline btn-large"
                onClick={() => navigate("/call-advisor")}
              >
                <span className="btn-icon">📞</span>
                Speak with an Advisor
              </button>
 */}

            </div>
            <div className="hero-highlights">
              <div className="highlight">
                <div className="highlight-icon">✅</div>
                <span>No Hidden Fees</span>
              </div>
              <div className="highlight">
                <div className="highlight-icon">⚡</div>
                <span>Instant Approval</span>
              </div>
              <div className="highlight">
                <div className="highlight-icon">🔒</div>
                <span>256-bit Encryption</span>
              </div>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <h3>50,000+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat">
                <h3>$2B+</h3>
                <p>Loans Funded</p>
              </div>
              <div className="stat">
                <h3>4.8/5</h3>
                <p>Customer Rating</p>
              </div>
              <div className="stat">
                <h3>98%</h3>
                <p>Approval Rate</p>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              <img src="https://images.unsplash.com/photo-1579621970795-87facc2f976d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Happy family in new home" />
              <div className="image-overlay">
                <div className="overlay-content">
                  <h3>Special Offer</h3>
                  <p>Get 0.5% lower APR for first-time borrowers!</p>
                  <button
                    className="btn btn-primary btn-small"
                    onClick={() => navigate("/learn-more")}
                  >
                    Learn More
                  </button>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="calculator-section">
        <div className="container">
          <h2 className="section-title">Smart Loan Calculator</h2>
          <p className="section-subtitle">Customize your loan and see real-time payment estimates</p>
          <div className="calculator-container">
            <div className="calculator-inputs">
              <div className="input-group">
                <label htmlFor="loanAmount">
                  <span className="input-label">Loan Amount</span>
                  <span className="input-value">₹{loanAmount.toLocaleString('en-IN')}</span>
                </label>
                <input
                  type="range"
                  id="loanAmount"
                  min="50000"
                  max="10000000"
                  step="50000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                />
                <div className="range-labels">
                  <span>₹50,000</span>
                  <span>₹50,00,000</span>
                  <span>₹1,00,00,000</span>
                </div>
              </div>
              <div className="input-group">
                <label htmlFor="loanTerm">
                  <span className="input-label">Loan Term</span>
                  <span className="input-value">{loanTerm} months</span>
                </label>
                <input
                  type="range"
                  id="loanTerm"
                  min="6"
                  max="84"
                  step="6"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(parseInt(e.target.value))}
                />
                <div className="range-labels">
                  <span>6 months</span>
                  <span>36 months</span>
                  <span>84 months</span>
                </div>
              </div>
              <div className="purpose-selector">
                <p className="selector-title">What do you need the loan for?</p>
                <div className="purpose-options">
                  {loanPurposes.map(purpose => (
                    <button
                      key={purpose.id}
                      className={`purpose-option ${loanPurpose === purpose.id ? 'active' : ''}`}
                      onClick={() => setLoanPurpose(purpose.id)}
                    >
                      <span className="purpose-icon">{purpose.icon}</span>
                      <span className="purpose-name">{purpose.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="calculator-tips">
                <h4>💡 Tips for Better Rates</h4>
                <ul>
                  <li>Credit score above 700 can qualify for lower rates</li>
                  <li>Shorter terms generally have lower total interest</li>
                  <li>Automatic payments may earn you a rate discount</li>
                </ul>
              </div>
            </div>
            <div className="calculator-results">
              <div className="result-card">
                <div className="result-header">
                  <h3>Your Estimated Payment</h3>
                  <div className="rate-badge">APR: 5.9% - 24.9%</div>
                </div>
                <div className="payment-display">
                  <div className="payment-amount">₹{calculateMonthlyPayment().toLocaleString('en-IN')}</div>
                  <div className="payment-period">per month</div>
                </div>
                <div className="result-details">
                  <div className="detail">
                    <span>Loan Amount</span>
                    <span className="detail-value">₹{loanAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="detail">
                    <span>Loan Term</span>
                    <span className="detail-value">{loanTerm} months</span>
                  </div>
                  <div className="detail">
                    <span>Interest Rate</span>
                    <span className="detail-value">7% - 9% APR</span>
                  </div>
                  <div className="detail">
                    <span>Estimated APR</span>
                    <span className="detail-value">7.5%</span>
                  </div>
                  <div className="detail total">
                    <span>Total Payment</span>
                    <span className="detail-value">₹{(calculateMonthlyPayment() * loanTerm).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="detail total">
                    <span>Total Interest</span>
                    <span className="detail-value">₹{((calculateMonthlyPayment() * loanTerm) - loanAmount).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-full"
                  onClick={() => navigate("/pre-approved")}
                >
                  <span className="btn-icon">🚀</span>
                  Get Pre-approved Now
                </button>

                <p className="disclaimer">*This is an estimate. Your actual rate may vary based on creditworthiness.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="loan-types-section" id="loans">
        <div className="container">
          <h2 className="section-title">Comprehensive Loan Solutions</h2>
          <p className="section-subtitle">Choose from our wide range of loan products designed for every need</p>

          <div className="loan-tabs">
            {loanTypes.map(loan => (
              <button
                key={loan.id}
                className={`loan-tab ${activeTab === loan.id ? 'active' : ''}`}
                onClick={() => setActiveTab(loan.id)}
              >
                {loan.name}
              </button>
            ))}
          </div>

          <div className="loan-types-grid">
            {loanTypes.map(loan => (
              <div
                key={loan.id}
                className={`loan-type-card ${activeTab === loan.id ? 'active' : ''}`}
              >
                <div className="loan-image">
                  <img src={loan.image} alt={loan.name} />
                  <div className="loan-badge">Popular</div>
                </div>
                <div className="loan-content">
                  <h3>{loan.name}</h3>
                  <p className="loan-description">{loan.description}</p>
                  <div className="loan-features">
                    {loan.features.map((feature, index) => (
                      <div key={index} className="feature">
                        <span className="feature-icon">✓</span>
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className="loan-actions">
                    <button
                      className="btn btn-primary"
                      onClick={() => navigate(`/loan-application/${loan.id}`)}
                    >
                      Apply Now
                    </button>

                    <button
                      className="btn btn-outline"
                      onClick={() => navigate(`/loan-details/${loan.id}`)}
                    >
                      View Details
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>

          <div className="section-cta">
            <h3>Not sure which loan is right for you?</h3>
            <p>Our loan advisors can help you choose the best option for your situation.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate("/free-consultation")}
            >
              <span className="btn-icon">💬</span>
              Free Consultation
            </button>

          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Borrowers Choose Us</h2>
          <p className="section-subtitle">Experience the difference with our customer-first approach</p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast Approval</h3>
              <p>Get a decision in as little as 60 seconds with our automated approval system.</p>
              <a href="#learn-more" className="feature-link">Learn more →</a>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Bank-Level Security</h3>
              <p>Your personal and financial information is protected with 256-bit encryption.</p>
              <a href="#learn-more" className="feature-link">Learn more →</a>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Flexible Repayment</h3>
              <p>Choose from multiple repayment options that fit your budget and timeline.</p>
              <a href="#learn-more" className="feature-link">Learn more →</a>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Dedicated Support</h3>
              <p>Get personalized assistance from our loan specialists throughout the process.</p>
              <a href="#learn-more" className="feature-link">Learn more →</a>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Credit Building</h3>
              <p>On-time payments are reported to credit bureaus to help improve your score.</p>
              <a href="#learn-more" className="feature-link">Learn more →</a>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Rate Match Guarantee</h3>
              <p>Find a better rate? We'll match it or give you $100.</p>
              <a href="#learn-more" className="feature-link">Terms apply →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Join thousands of satisfied customers who achieved their financial goals</p>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-header">
                  <img src={testimonial.image} alt={testimonial.name} className="testimonial-avatar" />
                  <div className="testimonial-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                  <div className="testimonial-rating">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <div className="testimonial-content">
                  <p>"{testimonial.content}"</p>
                </div>
                <div className="testimonial-loan">
                  <span className="loan-type">Personal Loan</span>
                  <span className="loan-amount">$15,000</span>
                </div>
              </div>
            ))}
          </div>

          <div className="trust-badges">
            <div className="trust-badge">
              <div className="badge-icon">🏆</div>
              <span>Best Online Lender 2023</span>
            </div>
            <div className="trust-badge">
              <div className="badge-icon">⭐</div>
              <span>4.8/5 Trustpilot</span>
            </div>
            <div className="trust-badge">
              <div className="badge-icon">🔒</div>
              <span>BBB Accredited A+</span>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Get answers to common questions about our loan process</p>

          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-card">
                <h3 className="faq-question">
                  <span className="faq-icon">❓</span>
                  {faq.question}
                </h3>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="faq-cta">
            <p>Still have questions? Our customer support team is here to help 24/7.</p>
            <button
              className="btn btn-outline"
              onClick={() => navigate("/support")}
            >
              <span className="btn-icon">💬</span>
              Chat with Support
            </button>

          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Take Control of Your Finances?</h2>
            <p>Apply today and get a decision in minutes. No impact on your credit score to check your rate.</p>

            <div className="cta-steps">
              <div className="step">
                <div className="step-number">1</div>
                <h4>Check Your Rate</h4>
                <p>60-second application</p>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <h4>Choose Your Loan</h4>
                <p>Compare offers</p>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <h4>Get Your Funds</h4>
                <p>As fast as 24 hours</p>
              </div>
            </div>

            <div className="cta-buttons">
              <button
                type="button"
                className="btn btn-primary btn-large"
                onClick={() => {
                  console.log("Start Application clicked");
                  navigate("/loan-application-2");
                }}
              >
                <span className="btn-icon">🚀</span>
                Start Your Application
              </button>



              <button className="btn btn-outline btn-large">
                <span className="btn-icon">📱</span>
                Download Our App
              </button>
            </div>

            <div className="security-notice">
              <span className="security-icon">🔒</span>
              <span>Your information is secure and never shared without your permission</span>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;