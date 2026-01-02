import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoanAgainstProperty.css';

const LoanAgainstProperty = () => {
  const navigate = useNavigate();
  const [propertyValue, setPropertyValue] = useState(10000000);
  const [loanAmount, setLoanAmount] = useState(7000000);
  const [propertyType, setPropertyType] = useState('residential');

  const propertyTypes = [
    { id: 'residential', name: 'Residential', ltv: 70 },
    { id: 'commercial', name: 'Commercial', ltv: 65 },
    { id: 'industrial', name: 'Industrial', ltv: 60 },
    { id: 'plot', name: 'Plot', ltv: 50 }
  ];

  const calculateEMI = () => {
    const rate = 0.095 / 12;
    const months = 240; // 20 years default
    const emi = loanAmount * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1);
    return Math.round(emi);
  };

  return (
    <div className="lap-loan-page">
      <section className="lap-loan-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Loan Against <span className="highlight">Property</span></h1>
            <p className="hero-subtitle">Unlock the value of your property for major financial needs</p>
            <div className="hero-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Up to ₹10 Crores</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Interest: 8.5% - 11% p.a.</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Tenure: Up to 20 Years</span>
              </div>
            </div>
            <button className="btn-apply-now" onClick={() => navigate('/login')}>
              <i className="fas fa-landmark"></i>
              Apply for LAP
            </button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Loan Against Property" />
          </div>
        </div>
      </section>

      <section className="calculator-section">
        <div className="container">
          <h2>LAP Calculator</h2>
          <div className="calculator-container">
            <div className="calculator-inputs">
              <div className="input-group">
                <label>Property Value</label>
                <input type="range" min="1000000" max="100000000" value={propertyValue} 
                  onChange={(e) => setPropertyValue(e.target.value)} />
                <div className="value-display">₹{propertyValue.toLocaleString()}</div>
              </div>

              <div className="input-group">
                <label>Loan Amount</label>
                <input type="range" min="500000" max={propertyValue * 0.7} value={loanAmount} 
                  onChange={(e) => setLoanAmount(e.target.value)} />
                <div className="value-display">₹{loanAmount.toLocaleString()} ({(loanAmount/propertyValue*100).toFixed(0)}% LTV)</div>
              </div>

              <div className="input-group">
                <label>Property Type</label>
                <div className="property-options">
                  {propertyTypes.map(type => (
                    <button key={type.id} className={`property-option ${propertyType === type.id ? 'active' : ''}`}
                      onClick={() => setPropertyType(type.id)}>
                      {type.name} (Max {type.ltv}% LTV)
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="calculator-results">
              <div className="result-card">
                <h3>Loan Estimate</h3>
                <div className="result-details">
                  <div className="detail">
                    <span>Maximum Loan</span>
                    <span>₹{(propertyValue * 0.7).toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Monthly EMI</span>
                    <span>₹{calculateEMI().toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Processing Time</span>
                    <span>7-10 days</span>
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

export default LoanAgainstProperty;