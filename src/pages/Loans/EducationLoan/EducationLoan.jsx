import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EducationLoan.css';

const EducationLoan = () => {
  const navigate = useNavigate();
  const [courseFee, setCourseFee] = useState(1000000);
  const [tenure, setTenure] = useState(120);
  const [income, setIncome] = useState(50000);

  const courses = [
    { id: 'engineering', name: 'Engineering', maxAmount: 2000000 },
    { id: 'medical', name: 'Medical', maxAmount: 5000000 },
    { id: 'mba', name: 'MBA', maxAmount: 3000000 },
    { id: 'study-abroad', name: 'Study Abroad', maxAmount: 8000000 }
  ];

  const calculateEMI = () => {
    const rate = 0.085 / 12;
    const months = tenure;
    const emi = courseFee * rate * Math.pow(1 + rate, months) / (Math.pow(1 + rate, months) - 1);
    return Math.round(emi);
  };

  return (
    <div className="education-loan-page">
      <section className="education-loan-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Education <span className="highlight">Loan</span></h1>
            <p className="hero-subtitle">Invest in your future with our comprehensive education financing</p>
            <div className="hero-features">
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Up to ₹1.5 Crores</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Interest: 8.5% - 11% p.a.</span>
              </div>
              <div className="feature">
                <i className="fas fa-check-circle"></i>
                <span>Moratorium Period Available</span>
              </div>
            </div>
            <button className="btn-apply-now" onClick={() => navigate('/login')}>
              <i className="fas fa-graduation-cap"></i>
              Apply for Education Loan
            </button>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Education Loan" />
          </div>
        </div>
      </section>

      <section className="calculator-section">
        <div className="container">
          <h2>Education Loan Calculator</h2>
          <div className="calculator-container">
            <div className="calculator-inputs">
              <div className="input-group">
                <label>Course Fee</label>
                <input type="range" min="100000" max="15000000" value={courseFee} 
                  onChange={(e) => setCourseFee(e.target.value)} />
                <div className="value-display">₹{courseFee.toLocaleString()}</div>
              </div>

              <div className="input-group">
                <label>Course Type</label>
                <div className="course-options">
                  {courses.map(course => (
                    <button key={course.id} className="course-option">
                      {course.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label>Repayment Tenure (years)</label>
                <input type="range" min="5" max="15" value={tenure/12} 
                  onChange={(e) => setTenure(e.target.value * 12)} />
                <div className="value-display">{tenure/12} years</div>
              </div>
            </div>

            <div className="calculator-results">
              <div className="result-card">
                <h3>Loan Summary</h3>
                <div className="result-details">
                  <div className="detail">
                    <span>Course Fee</span>
                    <span>₹{courseFee.toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Monthly EMI</span>
                    <span>₹{calculateEMI().toLocaleString()}</span>
                  </div>
                  <div className="detail">
                    <span>Moratorium Period</span>
                    <span>6-12 months</span>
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

export default EducationLoan;