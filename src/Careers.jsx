import React from "react";
import "./Careers.css";

const Careers = () => {
  return (
    <div style={{ maxWidth: "800px", margin: "60px auto", padding: "30px" }}>
      <h1>Careers at QuickLoanPro</h1>
      <p>
        Join our mission to make finance simple, transparent, and accessible.
      </p>

      <h3>💼 Open Positions</h3>
      <ul>
        <li>Loan Relationship Manager</li>
        <li>Customer Support Executive</li>
        <li>Credit Risk Analyst</li>
        <li>Frontend React Developer</li>
        <li>Backend API Developer</li>
      </ul>

      <h3>🌟 Why Work With Us?</h3>
      <ul>
        <li>Fast-growing fintech company</li>
        <li>Learning & career growth</li>
        <li>Friendly work culture</li>
        <li>Competitive salary</li>
      </ul>

      <button className="btn-primary">
        Apply for Careers
      </button>
    </div>
  );
};

export default Careers;
