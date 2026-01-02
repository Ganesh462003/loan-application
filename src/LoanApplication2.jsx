import React from "react";
import "./LoanApplication2.css";

const LoanApplication2 = () => {
  return (
    <div className="loan-app2-container">
      <h1>Loan Application</h1>
      <p className="subtitle">
        Get started with your loan in just a few simple steps
      </p>

      <div className="info-box">
        <h3>📌 Loan Types Available</h3>
        <ul>
          <li>Personal Loan</li>
          <li>Home Loan</li>
          <li>Education Loan</li>
          <li>Business Loan</li>
          <li>Medical Emergency Loan</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>✅ Eligibility Criteria</h3>
        <ul>
          <li>Age between 21 – 60 years</li>
          <li>Minimum CIBIL score: 650+</li>
          <li>Valid income proof</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>📄 Documents Required</h3>
        <ul>
          <li>Aadhaar / PAN Card</li>
          <li>Last 6 months bank statement</li>
          <li>Salary slips / IT returns</li>
        </ul>
      </div>

      <button className="btn btn-primary btn-large">
        Continue Application
      </button>
    </div>
  );
};

export default LoanApplication2;
