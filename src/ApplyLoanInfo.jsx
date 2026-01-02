import React from "react";
import "./ApplyLoanInfo.css";

const ApplyLoanInfo = () => {
  return (
    <div style={{ maxWidth: "800px", margin: "60px auto", padding: "30px" }}>
      <h1>Apply for a Loan</h1>
      <p>
        Start your loan journey with fast approvals and flexible repayment
        options.
      </p>

      <h3>📌 Loan Types Available</h3>
      <ul>
        <li>Personal Loan</li>
        <li>Home Loan</li>
        <li>Education Loan</li>
        <li>Business Loan</li>
        <li>Medical Emergency Loan</li>
      </ul>

      <h3>✅ Why Choose Our Loans?</h3>
      <ul>
        <li>Instant approval</li>
        <li>Low interest rates</li>
        <li>No hidden charges</li>
        <li>Flexible EMIs</li>
      </ul>

      <button className="btn-primary">
        Continue Application
      </button>
    </div>
  );
};

export default ApplyLoanInfo;
