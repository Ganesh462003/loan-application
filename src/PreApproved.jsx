import React from "react";
import "./PreApproved.css";

const PreApproved = () => {
  return (
    <div className="pre-approved-container">
      <h1>Pre-Approval Check</h1>
      <p className="subtitle">
        Get an instant pre-approval without affecting your credit score
      </p>

      <div className="info-box">
        <h3>✅ What Pre-Approval Means</h3>
        <ul>
          <li>Soft credit check (no CIBIL impact)</li>
          <li>See eligible loan amount</li>
          <li>Know expected interest rate range</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>📌 Basic Eligibility</h3>
        <ul>
          <li>Age: 21 – 60 years</li>
          <li>Minimum monthly income required</li>
          <li>Valid PAN & Aadhaar</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>⏱ What Happens Next?</h3>
        <ul>
          <li>Submit basic details</li>
          <li>Instant eligibility result</li>
          <li>Proceed to full application</li>
        </ul>
      </div>

      <button className="btn btn-primary btn-large">
        Continue to Eligibility Check
      </button>
    </div>
  );
};

export default PreApproved;
