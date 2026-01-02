import React from "react";
import { useLocation } from "react-router-dom";
import "./LoanApplicationForm.css";

const LoanApplicationForm = () => {
  const { state } = useLocation(); // data from LoanOffers

  return (
    <div className="apply-loan-container">
      <h1>Loan Application Form</h1>

      {state && (
        <div className="selected-offer">
          <h3>Selected Loan Offer</h3>
          <p><strong>Bank:</strong> {state.bank}</p>
          <p><strong>Interest Rate:</strong> {state.interest}</p>
          <p><strong>Loan Amount:</strong> {state.amount}</p>
          <p><strong>Tenure:</strong> {state.tenure}</p>
        </div>
      )}

      <form className="loan-form">
        <input type="text" placeholder="Full Name" required />
        <input type="tel" placeholder="Mobile Number" required />
        <input type="email" placeholder="Email Address" required />
        <input type="number" placeholder="Monthly Income" required />
        <input type="number" placeholder="Required Loan Amount" required />

        <button type="submit" className="btn-submit">
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default LoanApplicationForm;
