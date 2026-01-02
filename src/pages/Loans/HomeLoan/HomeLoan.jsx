import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomeLoan.css';

const HomeLoan = () => {
  const navigate = useNavigate();
  const [propertyValue, setPropertyValue] = useState(7500000);
  const [loanAmount, setLoanAmount] = useState(6000000);
  const [tenure, setTenure] = useState(240);
  const [income, setIncome] = useState(150000);

  const loanTypes = [
    {
      id: 'new-home',
      name: 'New Home Purchase',
      description: 'Buy your dream home',
      interest: '8.4% - 9.5%',
      features: ['Max 90% funding', 'Women get 0.1% lower rate', 'Builder tie-ups available']
    },
    {
      id: 'resale',
      name: 'Resale Home',
      description: 'Purchase pre-owned property',
      interest: '8.5% - 9.6%',
      features: ['Max 80% funding', 'Property valuation included', 'Legal assistance']
    },
    {
      id: 'plot',
      name: 'Plot Purchase',
      description: 'Buy land for construction',
      interest: '8.6% - 9.8%',
      features: ['Max 70% funding', 'Construction planning assistance', 'Approved layouts only']
    },
    {
      id: 'construction',
      name: 'Home Construction',
      description: 'Build on your own plot',
      interest: '8.5% - 9.7%',
      features: ['Stage-wise disbursal', 'Architect tie-ups', 'Material cost included']
    },
    {
      id: 'balance-transfer',
      name: 'Balance Transfer',
      description: 'Transfer existing home loan',
      interest: '8.2% - 9.0%',
      features: ['Top-up loan available', 'No processing fee offers', 'Reduced EMI options']
    },
    {
      id: 'home-extension',
      name: 'Home Extension',
      description: 'Expand your existing home',
      interest: '8.6% - 9.8%',
      features: ['Additional floor construction', 'Renovation included', 'Architect guidance']
    }
  ];

  const taxBenefits = [
    {
      section: 'Section 24(b)',
      description: 'Interest deduction up to ₹2 lakhs annually',
      conditions: 'For self-occupied property'
    },
    {
      section: 'Section 80C',
      description: 'Principal repayment deduction up to ₹1.5 lakhs',
      conditions: 'For loans taken for purchase/construction'
    },
    {
      section: 'Section 80EE',
      description: 'Additional interest deduction up to ₹50,000',
      conditions: 'For first-time home buyers'
    }
  ];

  const calculateEMI = () => {
    const rate = 0.085 / 12; // Monthly interest rate (8.5% annual)
    const months = tenure;
    const emi = loanAmount * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1);
    return Math.round(emi);
  };

  const calculateEligibility = () => {
    // 60 times monthly income or 80% of property value, whichever is lower
    const incomeBased = income * 60;
    const propertyBased = propertyValue * 0.8;
    return Math.min(incomeBased, propertyBased, 50000000); // Max ₹5 crores
  };

  const calculateLTV = () => {
    return Math.round((loanAmount / propertyValue) * 100);
  };

  const handleApplyNow = () => {
    navigate('/login');
  };

  return (
    <div className="home-loan-page">
      {/* Hero Section */}
      <section className="home-loan-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Home <span className="highlight">Loan</span></h1>
            <p className="hero-subtitle">Turn your dream home into reality with attractive interest rates and flexible repayment options</p>
            <div className="hero-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Loan up to ₹5 Crores</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Interest Rate: 8.4% - 9.5% p.a.</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Tenure: Up to 30 Years</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Max 90% Funding</span>
              </div>
            </div>
            <button className="btn-apply-now" onClick={handleApplyNow}>
              <i className="fas fa-home"></i>
              Apply for Home Loan
            </button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Dream Home" />
            <div className="image-overlay">
              <div className="overlay-content">
                <h3>Special Women Benefit</h3>
                <p>Women borrowers get 0.1% lower interest rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="calculator-section">
        <div className="container">
          <h2>Home Loan Calculator</h2>
          <p className="section-subtitle">Plan your home purchase with our comprehensive calculator</p>
          
          <div className="calculator-container">
            <div className="calculator-inputs">
              <div className="input-group">
                <label>
                  <span>Property Value</span>
                  <span className="value">₹{propertyValue.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="1000000"
                  max="100000000"
                  step="500000"
                  value={propertyValue}
                  onChange={(e) => setPropertyValue(parseInt(e.target.value))}
                />
                <div className="range-labels">
                  <span>₹10L</span>
                  <span>₹50L</span>
                  <span>₹10Cr</span>
                </div>
              </div>

              <div className="input-group">
                <label>
                  <span>Loan Amount</span>
                  <span className="value">₹{loanAmount.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="500000"
                  max="50000000"
                  step="500000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                />
                <div className="range-labels">
                  <span>₹5L</span>
                  <span>₹25L</span>
                  <span>₹5Cr</span>
                </div>
                <div className="ltv-indicator">
                  <span>LTV Ratio: {calculateLTV()}%</span>
                  <div className="ltv-bar">
                    <div 
                      className="ltv-fill" 
                      style={{ width: `${Math.min(calculateLTV(), 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="input-group">
                <label>
                  <span>Loan Tenure (Years)</span>
                  <span className="value">{tenure / 12} years</span>
                </label>
                <input
                  type="range"
                  min="60"
                  max="360"
                  step="12"
                  value={tenure}
                  onChange={(e) => setTenure(parseInt(e.target.value))}
                />
                <div className="range-labels">
                  <span>5 yrs</span>
                  <span>15 yrs</span>
                  <span>30 yrs</span>
                </div>
              </div>

              <div className="input-group">
                <label>
                  <span>Monthly Income</span>
                  <span className="value">₹{income.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="50000"
                  max="500000"
                  step="10000"
                  value={income}
                  onChange={(e) => setIncome(parseInt(e.target.value))}
                />
                <div className="range-labels">
                  <span>₹50K</span>
                  <span>₹2.5L</span>
                  <span>₹5L</span>
                </div>
              </div>
            </div>

            <div className="calculator-results">
              <div className="result-card">
                <h3>Home Loan Summary</h3>
                <div className="emi-display">
                  <div className="emi-amount">₹{calculateEMI().toLocaleString()}</div>
                  <div className="emi-label">Monthly EMI</div>
                  <div className="emi-info">(EMI/Income Ratio: {((calculateEMI() / income) * 100).toFixed(1)}%)</div>
                </div>
                <div className="result-details">
                  <div className="detail">
                    <span>Property Value</span>
                    <span>₹{propertyValue.toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Loan Amount</span>
                    <span>₹{loanAmount.toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Interest Rate</span>
                    <span>8.5% p.a.</span>
                  </div>
                  <div className="detail">
                    <span>Loan Tenure</span>
                    <span>{tenure / 12} years</span>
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
                  Get Pre-Approval
                </button>
                <p className="disclaimer">*Rate may vary based on property type, location, and credit score</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Types */}
      <section className="loan-types-section">
        <div className="container">
          <h2>Types of Home Loans</h2>
          <p className="section-subtitle">Choose the perfect home loan for your needs</p>
          
          <div className="loan-types-grid">
            {loanTypes.map(loanType => (
              <div key={loanType.id} className="loan-type-card">
                <div className="card-header">
                  <h3>{loanType.name}</h3>
                  <div className="interest-badge">{loanType.interest}</div>
                </div>
                <p className="loan-description">{loanType.description}</p>
                <div className="loan-features">
                  <h4>Features:</h4>
                  <ul>
                    {loanType.features.map((feature, index) => (
                      <li key={index}>
                        <i className="fas fa-check"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="btn-apply-type" onClick={handleApplyNow}>
                  Apply for {loanType.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tax Benefits */}
      <section className="tax-benefits-section">
        <div className="container">
          <h2>Tax Benefits on Home Loan</h2>
          <div className="tax-benefits-grid">
            {taxBenefits.map((benefit, index) => (
              <div key={index} className="tax-benefit-card">
                <div className="benefit-header">
                  <h3>{benefit.section}</h3>
                  <div className="benefit-icon">
                    <i className="fas fa-file-invoice-dollar"></i>
                  </div>
                </div>
                <p className="benefit-description">{benefit.description}</p>
                <div className="benefit-conditions">
                  <i className="fas fa-info-circle"></i>
                  <span>{benefit.conditions}</span>
                </div>
                <div className="benefit-amount">
                  <span>Annual Savings:</span>
                  <span className="amount">Up to ₹70,000</span>
                </div>
              </div>
            ))}
          </div>
          <div className="tax-note">
            <p><strong>Note:</strong> Tax benefits are subject to Income Tax Act provisions. Consult your tax advisor for exact calculations.</p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <h2>Home Loan Process</h2>
          <div className="process-timeline">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Application & Documents</h3>
                <p>Submit online application with required documents</p>
                <span className="step-duration">1-2 days</span>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Property Verification</h3>
                <p>Technical and legal verification of property</p>
                <span className="step-duration">3-5 days</span>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Credit Approval</h3>
                <p>Credit assessment and loan sanction</p>
                <span className="step-duration">2-3 days</span>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Legal & Valuation</h3>
                <p>Property valuation and legal documentation</p>
                <span className="step-duration">3-4 days</span>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>Disbursement</h3>
                <p>Loan amount disbursed to builder/seller</p>
                <span className="step-duration">1-2 days</span>
              </div>
            </div>
          </div>
          <div className="total-duration">
            <i className="fas fa-clock"></i>
            <span>Total Processing Time: 10-15 working days</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Why Choose Our Home Loan?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-percentage"></i>
              </div>
              <h3>Low Interest Rates</h3>
              <p>Competitive rates starting from 8.4% with special rates for women</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>High LTV Ratio</h3>
              <p>Get up to 90% of property value as loan for new homes</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-file-contract"></i>
              </div>
              <h3>Balance Transfer</h3>
              <p>Transfer existing home loan to save on interest</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-home"></i>
              </div>
              <h3>Top-up Loan</h3>
              <p>Additional funds for renovation or other needs</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Insurance Options</h3>
              <p>Home loan protection and property insurance</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>Dedicated Manager</h3>
              <p>Personal relationship manager for guidance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Own Your Dream Home?</h2>
            <p>Get pre-approved for a home loan and start your home search with confidence</p>
            <div className="cta-buttons">
              <button className="btn-primary" onClick={handleApplyNow}>
                <i className="fas fa-file-alt"></i>
                Apply for Pre-Approval
              </button>
              <button className="btn-secondary">
                <i className="fas fa-calculator"></i>
                EMI Calculator
              </button>
              <button className="btn-outline">
                <i className="fas fa-download"></i>
                Download Checklist
              </button>
            </div>
            <div className="expert-consultation">
              <h3>Need Expert Advice?</h3>
              <div className="expert-info">
                <div className="expert-card">
                  <i className="fas fa-user-tie"></i>
                  <h4>Loan Advisor</h4>
                  <p>Personalized guidance on loan options</p>
                  <button className="btn-consult">Book Consultation</button>
                </div>
                <div className="expert-card">
                  <i className="fas fa-balance-scale"></i>
                  <h4>Legal Expert</h4>
                  <p>Property documentation assistance</p>
                  <button className="btn-consult">Get Legal Help</button>
                </div>
                <div className="expert-card">
                  <i className="fas fa-search"></i>
                  <h4>Property Search</h4>
                  <p>Find verified properties</p>
                  <button className="btn-consult">Browse Properties</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeLoan;