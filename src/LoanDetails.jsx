import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./LoanDetails.css";

const loanInfo = {
  personal: {
    title: "Personal Loan",
    details:
      "Personal loans are unsecured loans used for medical, travel, wedding, or emergency needs.",
    interest: "10.5% – 18%",
    tenure: "12 – 60 months",
  },
  home: {
    title: "Home Loan",
    details:
      "Home loans help you purchase or construct a house with long tenure and low interest.",
    interest: "8.5% – 10.5%",
    tenure: "10 – 30 years",
  },
  auto: {
    title: "Auto Loan",
    details:
      "Auto loans finance new or used vehicles with fast approvals.",
    interest: "9% – 14%",
    tenure: "12 – 84 months",
  },
  business: {
    title: "Business Loan",
    details:
      "Business loans help expand or manage working capital needs.",
    interest: "12% – 24%",
    tenure: "12 – 60 months",
  },
  student: {
    title: "Education Loan",
    details:
      "Education loans support higher studies in India or abroad.",
    interest: "7.5% – 13%",
    tenure: "Up to 15 years",
  },
  medical: {
    title: "Medical Loan",
    details:
      "Medical loans cover emergency and planned healthcare expenses.",
    interest: "10% – 20%",
    tenure: "6 – 48 months",
  },
};

const LoanDetails = () => {
  const { loanId } = useParams();
  const navigate = useNavigate();

  const loan = loanInfo[loanId];

  if (!loan) return <h2>Loan not found</h2>;

  return (
    <div className="loan-details-container">
      <h1>{loan.title}</h1>
      <p>{loan.details}</p>

      <div className="loan-meta">
        <p><strong>Interest Rate:</strong> {loan.interest}</p>
        <p><strong>Tenure:</strong> {loan.tenure}</p>
      </div>

      <button
        className="btn btn-primary"
        onClick={() => navigate(`/apply-loan/${loanId}`)}
      >
        Apply Now
      </button>
    </div>
  );
};

export default LoanDetails;
