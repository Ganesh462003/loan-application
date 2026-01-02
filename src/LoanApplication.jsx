import React from "react";
import { useParams } from "react-router-dom";
import "./LoanApplication.css";

const LoanApplication = () => {
  const { loanId } = useParams(); // ⭐ REQUIRED

  if (!loanId) {
    return <h2>Invalid Loan Type</h2>;
  }

  return (
    <div className="loan-application-container">
      <h1>Apply for {loanId.replace("-", " ").toUpperCase()} Loan</h1>

      <form className="loan-application-form">
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="tel" placeholder="Mobile Number" required />
        <input type="number" placeholder="Loan Amount (₹)" required />
        <input type="number" placeholder="Monthly Income (₹)" required />
        <input type="number" placeholder="CIBIL Score" required />

        <button className="btn btn-primary btn-full">
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default LoanApplication;
