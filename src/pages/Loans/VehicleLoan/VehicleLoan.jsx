import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './VehicleLoan.css';

const VehicleLoan = () => {
  const navigate = useNavigate();
  const [vehiclePrice, setVehiclePrice] = useState(1000000);
  const [downPayment, setDownPayment] = useState(200000);
  const [loanTenure, setLoanTenure] = useState(60);

  const vehicleTypes = [
    { id: 'car-new', name: 'New Car', interest: 7.5, maxLTV: 90 },
    { id: 'car-used', name: 'Used Car', interest: 9.5, maxLTV: 80 },
    { id: 'bike', name: 'Two Wheeler', interest: 10.5, maxLTV: 85 },
    { id: 'commercial', name: 'Commercial Vehicle', interest: 8.5, maxLTV: 80 }
  ];

  const calculateLoanAmount = () => {
    return vehiclePrice - downPayment;
  };

  const calculateEMI = () => {
    const loanAmount = calculateLoanAmount();
    const rate = 0.085 / 12; // 8.5% annual
    const months = loanTenure;
    const emi = loanAmount * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1);
    return Math.round(emi);
  };

  return (
    <div className="vehicle-loan-page">
      <section className="vehicle-loan-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Vehicle <span className="highlight">Loan</span></h1>
            <p className="hero-subtitle">Drive home your dream vehicle with easy financing options</p>
            <div className="hero-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>100% On-road Funding</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Interest: 7.5% - 12% p.a.</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Tenure: 1-7 Years</span>
              </div>
            </div>
            <button className="btn-apply-now" onClick={() => navigate('/login')}>
              <i className="fas fa-car"></i>
              Apply for Vehicle Loan
            </button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Vehicle Loan" />
          </div>
        </div>
      </section>

      <section className="calculator-section">
        <div className="container">
          <h2>Vehicle Loan Calculator</h2>
          <div className="calculator-container">
            <div className="calculator-inputs">
              <div className="input-group">
                <label>Vehicle Price</label>
                <input type="range" min="50000" max="10000000" value={vehiclePrice} 
                  onChange={(e) => setVehiclePrice(e.target.value)} />
                <div className="value-display">₹{vehiclePrice.toLocaleString()}</div>
              </div>

              <div className="input-group">
                <label>Down Payment</label>
                <input type="range" min="0" max={vehiclePrice * 0.5} value={downPayment} 
                  onChange={(e) => setDownPayment(e.target.value)} />
                <div className="value-display">₹{downPayment.toLocaleString()} ({(downPayment/vehiclePrice*100).toFixed(0)}%)</div>
              </div>

              <div className="input-group">
                <label>Vehicle Type</label>
                <div className="vehicle-options">
                  {vehicleTypes.map(vehicle => (
                    <button key={vehicle.id} className="vehicle-option">
                      {vehicle.name}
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
    </div>
  );
};

export default VehicleLoan;