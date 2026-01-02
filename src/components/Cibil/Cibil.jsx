import React, { useState } from 'react';
import './Cibil.css';
import { useNavigate } from 'react-router-dom';

const Cibil = () => {
  const [panNumber, setPanNumber] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [showScore, setShowScore] = useState(false);
  const [score, setScore] = useState(750);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  const handleCheckScore = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Generate random score between 300-900
      const randomScore = Math.floor(Math.random() * 600) + 300;
      setScore(randomScore);
      setShowScore(true);
      setLoading(false);
    }, 2000);
  };

  const getScoreColor = (score) => {
    if (score >= 750) return '#4CAF50';
    if (score >= 650) return '#FF9800';
    return '#F44336';
  };

  const getScoreCategory = (score) => {
    if (score >= 750) return 'Excellent';
    if (score >= 650) return 'Good';
    if (score >= 550) return 'Fair';
    return 'Poor';
  };

  const creditFactors = [
    { factor: 'Payment History', impact: 'High', status: 'Good' },
    { factor: 'Credit Utilization', impact: 'High', status: 'Excellent' },
    { factor: 'Credit Age', impact: 'Medium', status: 'Good' },
    { factor: 'Credit Mix', impact: 'Medium', status: 'Fair' },
    { factor: 'New Credit', impact: 'Low', status: 'Good' },
  ];

  const tips = [
    'Pay your bills on time every month',
    'Keep credit card balances below 30% of limit',
    'Avoid applying for multiple loans at once',
    'Maintain a healthy mix of credit types',
    'Review your credit report regularly for errors',
  ];

  return (
    <div className="cibil-page">
      <div className="cibil-container">
        <div className="cibil-header">
          <h1>Check Your <span className="highlight">CIBIL Score</span> Instantly</h1>
          <p>Know your creditworthiness and improve your chances of loan approval</p>
        </div>

        {!showScore ? (
          <div className="cibil-form-card">
            <div className="form-header">
              <h2>Free CIBIL Score Check</h2>
              <p>No impact on your credit score</p>
            </div>

            <form onSubmit={handleCheckScore} className="cibil-form">
              <div className="form-group">
                <label>PAN Card Number</label>
                <input
                  type="text"
                  value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                  placeholder="Enter PAN number"
                  pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                  required
                />
                <small>Format: ABCDE1234F</small>
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  pattern="[0-9]{10}"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  required
                />
              </div>

              <div className="consent-checkbox">
                <input type="checkbox" id="consent" required />
                <label htmlFor="consent">
                  I authorize LoanPro to fetch my CIBIL score and agree to the{' '}
                  <a href="#terms">Terms & Conditions</a>
                </label>
              </div>

              <button type="submit" className="btn-check-score" disabled={loading}>
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Checking Score...
                  </>
                ) : (
                  <>
                    <i className="fas fa-chart-line"></i>
                    Check My CIBIL Score
                  </>
                )}
              </button>

              <div className="security-note">
                <i className="fas fa-shield-alt"></i>
                <span>Your data is 100% secure and confidential</span>
              </div>
            </form>
          </div>
        ) : (
          <div className="score-result-card">
            <div className="score-header">
              <h2>Your CIBIL Score</h2>
              <div className="score-badge" style={{ backgroundColor: getScoreColor(score) }}>
                {score}
              </div>
              <div className="score-category" style={{ color: getScoreColor(score) }}>
                {getScoreCategory(score)}
              </div>
            </div>

            <div className="score-meter">
              <div className="meter-scale">
                <span>300</span>
                <span>900</span>
              </div>
              <div className="meter-bar">
                <div
                  className="meter-fill"
                  style={{
                    width: `${((score - 300) / 600) * 100}%`,
                    backgroundColor: getScoreColor(score)
                  }}
                ></div>
                <div
                  className="meter-pointer"
                  style={{
                    left: `${((score - 300) / 600) * 100}%`,
                    backgroundColor: getScoreColor(score)
                  }}
                >
                  <div className="pointer-tooltip">{score}</div>
                </div>
              </div>
              <div className="meter-labels">
                <span>Poor</span>
                <span>Fair</span>
                <span>Good</span>
                <span>Excellent</span>
              </div>
            </div>

            <div className="credit-factors">
              <h3>Credit Score Factors</h3>
              <div className="factors-grid">
                {creditFactors.map((factor, index) => (
                  <div key={index} className="factor-card">
                    <h4>{factor.factor}</h4>
                    <div className="factor-details">
                      <span className="impact">Impact: {factor.impact}</span>
                      <span className="status">Status: {factor.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="improvement-tips">
              <h3>Tips to Improve Your Score</h3>
              <ul>
                {tips.map((tip, index) => (
                  <li key={index}>
                    <i className="fas fa-check-circle"></i>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="action-buttons">
              {/* <button className="btn-download">
                <i className="fas fa-download"></i>
                Download Report
              </button> */}
              <button
                className="btn-loan-offers"
                onClick={() => navigate("/loan-offers")}
              >
                <i className="fas fa-percentage"></i>
                View Loan Offers
              </button>
              <button
                className="btn-download"
                onClick={() => {
                  window.location.href = "/loan-report.pdf";
                }}
              >
                <i className="fas fa-download"></i>
                Download Report
              </button>




              <button className="btn-check-again" onClick={() => setShowScore(false)}>
                <i className="fas fa-redo"></i>
                Check Again
              </button>
            </div>
          </div>
        )}

        <div className="cibil-info">
          <div className="info-card">
            <i className="fas fa-question-circle"></i>
            <h3>What is CIBIL Score?</h3>
            <p>A 3-digit number that represents your creditworthiness. It ranges from 300 to 900.</p>
          </div>
          <div className="info-card">
            <i className="fas fa-calculator"></i>
            <h3>How is it Calculated?</h3>
            <p>Based on payment history, credit utilization, credit age, credit mix, and new credit.</p>
          </div>
          <div className="info-card">
            <i className="fas fa-chart-line"></i>
            <h3>Why is it Important?</h3>
            <p>Higher scores increase loan approval chances and get you better interest rates.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cibil;