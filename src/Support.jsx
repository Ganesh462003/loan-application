import React from "react";
import "./Support.css";

const Support = () => {
  return (
    <div className="support-container">
      <h1>Customer Support</h1>
      <p className="subtitle">
        We’re here to help you with your loan queries 24/7
      </p>

      <div className="support-cards">
        <div className="support-card">
          <h3>💳 Loan Application Help</h3>
          <p>Issues with applying, document upload, or eligibility.</p>
        </div>

        <div className="support-card">
          <h3>📄 EMI & Payments</h3>
          <p>Questions about EMI dates, penalties, or repayment.</p>
        </div>

        <div className="support-card">
          <h3>🔒 Account & Security</h3>
          <p>Password reset, data privacy, and security concerns.</p>
        </div>
      </div>

      <div className="chat-box">
        <div className="chat-message bot">
          👋 Hi! Welcome to QuickLoanPro Support.
        </div>
        <div className="chat-message bot">
          How can we help you today?
        </div>
      </div>

      <div className="support-actions">
        <a href="tel:8897234972" className="btn btn-primary">
          📞 Call Support
        </a>
        <a href="mailto:support@quickloanpro.com" className="btn btn-outline">
          ✉️ Email Support
        </a>
      </div>
    </div>
  );
};

export default Support;
