import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PersonalLoan.css';

const PersonalLoan = () => {
  const navigate = useNavigate();
  const [loanAmount, setLoanAmount] = useState(500000);
  const [tenure, setTenure] = useState(36);
  const [income, setIncome] = useState(50000);
  const [selectedPurpose, setSelectedPurpose] = useState('debt-consolidation');

  const loanPurposes = [
    { id: 'debt-consolidation', name: 'Debt Consolidation', icon: '💰' },
    { id: 'home-renovation', name: 'Home Renovation', icon: '🏠' },
    { id: 'medical', name: 'Medical Emergency', icon: '🏥' },
    { id: 'wedding', name: 'Wedding', icon: '💒' },
    { id: 'education', name: 'Education', icon: '🎓' },
    { id: 'vacation', name: 'Vacation', icon: '✈️' },
    { id: 'electronics', name: 'Electronics', icon: '💻' },
    { id: 'business', name: 'Business Needs', icon: '💼' }
  ];

  const eligibilityCriteria = [
    'Age: 21 to 60 years',
    'Minimum Income: ₹25,000 per month',
    'Employment: Salaried or Self-employed',
    'Credit Score: 650+ preferred',
    'Employment Stability: 1+ year in current job',
    'CIBIL Score: 650+ (for best rates)'
  ];

  const requiredDocuments = [
    'PAN Card (Mandatory)',
    'Aadhaar Card',
    '3 months salary slips',
    '6 months bank statements',
    'Passport size photographs',
    'Address proof (Utility bill/Passport)',
    'Form 16/ITR (for self-employed)'
  ];

  const calculateEMI = () => {
    const rate = 0.12 / 12; // Monthly interest rate (12% annual)
    const months = tenure;
    const emi = loanAmount * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1);
    return Math.round(emi);
  };

  const calculateEligibility = () => {
    // Simple eligibility calculation (60 times monthly income)
    return Math.min(income * 60, 2500000); // Max ₹25 lakhs
  };

  const handleApplyNow = () => {
    navigate('/login'); // Redirect to login/application page
  };

  return (
    <div className="personal-loan-page">
      {/* Hero Section */}
      <section className="personal-loan-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Personal <span className="highlight">Loan</span></h1>
            <p className="hero-subtitle">Get funds for any personal need with quick approval and minimal documentation</p>
            <div className="hero-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Loan up to ₹25 Lakhs</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Interest Rate: 10.5% - 18% p.a.</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Tenure: 1 to 5 Years</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Instant Approval</span>
              </div>
            </div>
            <button className="btn-apply-now" onClick={handleApplyNow}>
              <i className="fas fa-rocket"></i>
              Apply Now
            </button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Personal Loan" />
            <div className="image-overlay">
              <div className="overlay-content">
                <h3>Special Offer</h3>
                <p>Get 0.5% lower interest rate for first-time borrowers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="calculator-section">
        <div className="container">
          <h2>Calculate Your EMI</h2>
          <p className="section-subtitle">Customize your loan and see real-time payment estimates</p>
          
          <div className="calculator-container">
            <div className="calculator-inputs">
              <div className="input-group">
                <label>
                  <span>Loan Amount</span>
                  <span className="value">₹{loanAmount.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="50000"
                  max="2500000"
                  step="50000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                />
                <div className="range-labels">
                  <span>₹50,000</span>
                  <span>₹12.5 L</span>
                  <span>₹25 L</span>
                </div>
              </div>

              <div className="input-group">
                <label>
                  <span>Tenure (Months)</span>
                  <span className="value">{tenure} months</span>
                </label>
                <input
                  type="range"
                  min="12"
                  max="60"
                  step="12"
                  value={tenure}
                  onChange={(e) => setTenure(parseInt(e.target.value))}
                />
                <div className="range-labels">
                  <span>12</span>
                  <span>36</span>
                  <span>60</span>
                </div>
              </div>

              <div className="input-group">
                <label>
                  <span>Monthly Income</span>
                  <span className="value">₹{income.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="20000"
                  max="500000"
                  step="10000"
                  value={income}
                  onChange={(e) => setIncome(parseInt(e.target.value))}
                />
                <div className="range-labels">
                  <span>₹20K</span>
                  <span>₹2.5L</span>
                  <span>₹5L</span>
                </div>
              </div>

              <div className="purpose-selector">
                <h4>Loan Purpose</h4>
                <div className="purpose-options">
                  {loanPurposes.map(purpose => (
                    <button
                      key={purpose.id}
                      className={`purpose-option ${selectedPurpose === purpose.id ? 'active' : ''}`}
                      onClick={() => setSelectedPurpose(purpose.id)}
                    >
                      <span className="purpose-icon">{purpose.icon}</span>
                      <span className="purpose-name">{purpose.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="calculator-results">
              <div className="result-card">
                <h3>Your Loan Summary</h3>
                <div className="emi-display">
                  <div className="emi-amount">₹{calculateEMI().toLocaleString()}</div>
                  <div className="emi-label">Monthly EMI</div>
                </div>
                <div className="result-details">
                  <div className="detail">
                    <span>Loan Amount</span>
                    <span>₹{loanAmount.toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Interest Rate</span>
                    <span>12% p.a.</span>
                  </div>
                  <div className="detail">
                    <span>Tenure</span>
                    <span>{tenure} months</span>
                  </div>
                  <div className="detail">
                    <span>Total Interest</span>
                    <span>₹{(calculateEMI() * tenure - loanAmount).toLocaleString()}</span>
                  </div>
                  <div className="detail total">
                    <span>Total Payment</span>
                    <span>₹{(calculateEMI() * tenure).toLocaleString()}</span>
                  </div>
                  <div className="detail eligibility">
                    <span>Eligible Amount</span>
                    <span>₹{calculateEligibility().toLocaleString()}</span>
                  </div>
                </div>
                <button className="btn-proceed" onClick={handleApplyNow}>
                  Proceed to Apply
                </button>
                <p className="disclaimer">*Interest rate may vary based on credit score and income</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Why Choose Our Personal Loan?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>Instant Approval</h3>
              <p>Get loan approval within minutes with our automated process</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-file-alt"></i>
              </div>
              <h3>Minimal Documentation</h3>
              <p>Only basic KYC and income documents required</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-money-bill-wave"></i>
              </div>
              <h3>No Collateral</h3>
              <p>Unsecured loan - no need to pledge any assets</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-calculator"></i>
              </div>
              <h3>Flexible Repayment</h3>
              <p>Choose tenure from 12 to 60 months as per your convenience</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>Digital Process</h3>
              <p>Complete your application online from anywhere</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Secure & Safe</h3>
              <p>Bank-level security for all your personal information</p>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="requirements-section">
        <div className="container">
          <h2>Eligibility & Documents</h2>
          <div className="requirements-grid">
            <div className="requirements-card">
              <div className="card-header">
                <i className="fas fa-clipboard-check"></i>
                <h3>Eligibility Criteria</h3>
              </div>
              <ul>
                {eligibilityCriteria.map((item, index) => (
                  <li key={index}>
                    <i className="fas fa-check"></i>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="requirements-card">
              <div className="card-header">
                <i className="fas fa-file-contract"></i>
                <h3>Required Documents</h3>
              </div>
              <ul>
                {requiredDocuments.map((doc, index) => (
                  <li key={index}>
                    <i className="fas fa-file"></i>
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interest Rates */}
      <section className="interest-rates-section">
        <div className="container">
          <h2>Interest Rates Based on Credit Score</h2>
          <div className="rates-table">
            <table>
              <thead>
                <tr>
                  <th>Credit Score Range</th>
                  <th>Interest Rate</th>
                  <th>Processing Fee</th>
                  <th>Approval Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>750+ (Excellent)</td>
                  <td className="rate-excellent">10.5% - 12%</td>
                  <td>0.5% - 1%</td>
                  <td>Within 1 hour</td>
                </tr>
                <tr>
                  <td>700-749 (Good)</td>
                  <td className="rate-good">12% - 14%</td>
                  <td>1% - 1.5%</td>
                  <td>Within 4 hours</td>
                </tr>
                <tr>
                  <td>650-699 (Fair)</td>
                  <td className="rate-fair">14% - 16%</td>
                  <td>1.5% - 2%</td>
                  <td>Within 24 hours</td>
                </tr>
                <tr>
                  <td>600-649 (Average)</td>
                  <td className="rate-average">16% - 18%</td>
                  <td>2% - 2.5%</td>
                  <td>24-48 hours</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <h2>Simple Application Process</h2>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-icon">
                <i className="fas fa-file-signature"></i>
              </div>
              <h3>Apply Online</h3>
              <p>Fill simple online form in 5 minutes</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-icon">
                <i className="fas fa-cloud-upload-alt"></i>
              </div>
              <h3>Upload Documents</h3>
              <p>Upload soft copies of required documents</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3>Get Approval</h3>
              <p>Receive instant approval decision</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-icon">
                <i className="fas fa-rupee-sign"></i>
              </div>
              <h3>Receive Money</h3>
              <p>Amount disbursed to your account</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How long does it take to get a personal loan?</h3>
              <p>For pre-approved customers: Within minutes. For new customers: 24-48 hours after document submission.</p>
            </div>
            <div className="faq-item">
              <h3>What is the minimum credit score required?</h3>
              <p>Minimum 600, but scores above 650 get better interest rates and faster approval.</p>
            </div>
            <div className="faq-item">
              <h3>Can I prepay my personal loan?</h3>
              <p>Yes, you can prepay after 6 months with nominal charges (1-2% of outstanding amount).</p>
            </div>
            <div className="faq-item">
              <h3>Is there any hidden charges?</h3>
              <p>No hidden charges. All fees are clearly mentioned upfront - processing fee, GST, and prepayment charges only.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Apply for Personal Loan?</h2>
            <p>Get instant approval and funds in your account within 24 hours</p>
            <div className="cta-buttons">
              <button className="btn-primary" onClick={handleApplyNow}>
                <i className="fas fa-edit"></i>
                Apply Online
              </button>
              <button className="btn-secondary">
                <i className="fas fa-download"></i>
                Download Application
              </button>
              <button className="btn-outline">
                <i className="fas fa-phone"></i>
                Call for Assistance
              </button>
            </div>
            <div className="contact-info">
              <div className="contact-item">
                <i className="fas fa-phone-alt"></i>
                <div>
                  <span className="label">Call us at</span>
                  <span className="value">1800-123-4567</span>
                </div>
              </div>
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <span className="label">Email us at</span>
                  <span className="value">personalloan@loanpro.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PersonalLoan;