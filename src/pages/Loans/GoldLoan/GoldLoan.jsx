import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './GoldLoan.css';

const GoldLoan = () => {
  const navigate = useNavigate();
  const [goldWeight, setGoldWeight] = useState(50);
  const [goldPurity, setGoldPurity] = useState(22);
  const [goldRate, setGoldRate] = useState(5500);
  const [loanTenure, setLoanTenure] = useState(12);

  const goldTypes = [
    { purity: 24, name: '24 Karat (99.9% Pure)', rate: 6000, multiplier: 0.9 },
    { purity: 22, name: '22 Karat (91.6% Pure)', rate: 5500, multiplier: 0.85 },
    { purity: 18, name: '18 Karat (75% Pure)', rate: 4500, multiplier: 0.75 },
    { purity: 14, name: '14 Karat (58.3% Pure)', rate: 3500, multiplier: 0.65 }
  ];

  const calculateLoanAmount = () => {
    const selectedType = goldTypes.find(type => type.purity === goldPurity);
    const value = goldWeight * selectedType.rate;
    const loanAmount = value * selectedType.multiplier;
    return Math.round(loanAmount);
  };

  const calculateEMI = () => {
    const loanAmount = calculateLoanAmount();
    const rate = 0.12 / 12; // 12% annual interest
    const months = loanTenure;
    const emi = loanAmount * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1);
    return Math.round(emi);
  };

  const features = [
    'Instant loan within 30 minutes',
    'Gold kept in safe custody',
    'No credit score required',
    'Transparent valuation process',
    'Easy gold redemption',
    'Insurance coverage included'
  ];

  return (
    <div className="gold-loan-page">
      <section className="gold-loan-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Gold <span className="highlight">Loan</span></h1>
            <p className="hero-subtitle">Get instant cash against your gold with minimal documentation</p>
            <div className="hero-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Loan within 30 minutes</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Interest: 7.5% - 14% p.a.</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Up to 85% of gold value</span>
              </div>
            </div>
            <button className="btn-apply-now" onClick={() => navigate('/login')}>
              <i className="fas fa-gem"></i>
              Apply for Gold Loan
            </button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1613243555978-636c48dc653c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Gold Loan" />
          </div>
        </div>
      </section>

      <section className="calculator-section">
        <div className="container">
          <h2>Gold Loan Calculator</h2>
          <div className="calculator-container">
            <div className="calculator-inputs">
              <div className="input-group">
                <label>Gold Weight (grams)</label>
                <input type="range" min="1" max="1000" value={goldWeight} onChange={(e) => setGoldWeight(e.target.value)} />
                <div className="value-display">{goldWeight} grams</div>
              </div>
              
              <div className="input-group">
                <label>Gold Purity</label>
                <div className="purity-options">
                  {goldTypes.map(type => (
                    <button key={type.purity} className={`purity-option ${goldPurity === type.purity ? 'active' : ''}`}
                      onClick={() => {
                        setGoldPurity(type.purity);
                        setGoldRate(type.rate);
                      }}>
                      {type.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label>Loan Tenure (months)</label>
                <input type="range" min="1" max="36" value={loanTenure} onChange={(e) => setLoanTenure(e.target.value)} />
                <div className="value-display">{loanTenure} months</div>
              </div>
            </div>

            <div className="calculator-results">
              <div className="result-card">
                <h3>Loan Estimate</h3>
                <div className="result-details">
                  <div className="detail">
                    <span>Gold Value</span>
                    <span>₹{(goldWeight * goldRate).toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Loan Amount</span>
                    <span>₹{calculateLoanAmount().toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Monthly EMI</span>
                    <span>₹{calculateEMI().toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Total Interest</span>
                    <span>₹{(calculateEMI() * loanTenure - calculateLoanAmount()).toLocaleString()}</span>
                  </div>
                </div>
                <button className="btn-proceed" onClick={() => navigate('/login')}>
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2>Why Choose Our Gold Loan?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-gem"></i>
                </div>
                <p>{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default GoldLoan;