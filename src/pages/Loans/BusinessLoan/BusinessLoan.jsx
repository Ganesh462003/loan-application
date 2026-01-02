import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BusinessLoan.css';

const BusinessLoan = () => {
  const navigate = useNavigate();
  const [loanAmount, setLoanAmount] = useState(500000);
  const [businessTurnover, setBusinessTurnover] = useState(1000000);
  const [businessAge, setBusinessAge] = useState(3);

  const businessTypes = [
    { id: 'startup', name: 'Startup', maxAmount: 1000000 },
    { id: 'msme', name: 'MSME', maxAmount: 5000000 },
    { id: 'manufacturing', name: 'Manufacturing', maxAmount: 20000000 },
    { id: 'trading', name: 'Trading', maxAmount: 10000000 }
  ];

  const calculateEMI = () => {
    const rate = 0.14 / 12;
    const months = 60; // 5 years default
    const emi = loanAmount * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1);
    return Math.round(emi);
  };

  return (
    <div className="business-loan-page">
      <section className="business-loan-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Business <span className="highlight">Loan</span></h1>
            <p className="hero-subtitle">Fuel your business growth with flexible working capital solutions</p>
            <div className="hero-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Up to ₹2 Crores</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Interest: 11% - 16% p.a.</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Quick Disbursal</span>
              </div>
            </div>
            <button className="btn-apply-now" onClick={() => navigate('/login')}>
              <i className="fas fa-briefcase"></i>
              Apply for Business Loan
            </button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Business Loan" />
          </div>
        </div>
      </section>

      <section className="calculator-section">
        <div className="container">
          <h2>Business Loan Calculator</h2>
          <div className="calculator-container">
            <div className="calculator-inputs">
              <div className="input-group">
                <label>Loan Amount</label>
                <input type="range" min="100000" max="20000000" value={loanAmount} 
                  onChange={(e) => setLoanAmount(e.target.value)} />
                <div className="value-display">₹{loanAmount.toLocaleString()}</div>
              </div>

              <div className="input-group">
                <label>Business Turnover</label>
                <input type="range" min="100000" max="100000000" value={businessTurnover} 
                  onChange={(e) => setBusinessTurnover(e.target.value)} />
                <div className="value-display">₹{businessTurnover.toLocaleString()}</div>
              </div>

              <div className="input-group">
                <label>Business Age (years)</label>
                <input type="range" min="0" max="20" value={businessAge} 
                  onChange={(e) => setBusinessAge(e.target.value)} />
                <div className="value-display">{businessAge} years</div>
              </div>
            </div>

            <div className="calculator-results">
              <div className="result-card">
                <h3>Loan Estimate</h3>
                <div className="result-details">
                  <div className="detail">
                    <span>Eligible Amount</span>
                    <span>₹{Math.min(loanAmount, businessTurnover * 0.2).toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Monthly EMI</span>
                    <span>₹{calculateEMI().toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Processing Time</span>
                    <span>48-72 hours</span>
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
    </div>
  );
};

export default BusinessLoan;