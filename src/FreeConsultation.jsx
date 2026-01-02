import React from "react";
import "./FreeConsultation.css";

const FreeConsultation = () => {
  return (
    <div className="consultation-container">
      <h1>Free Loan Consultation</h1>
      <p className="subtitle">
        Speak with our expert loan advisors and get personalized guidance
      </p>

      <div className="info-box">
        <h3>👨‍💼 How We Help You</h3>
        <ul>
          <li>Understand the best loan for your needs</li>
          <li>Check eligibility & credit score guidance</li>
          <li>Explain interest rates & EMI options</li>
          <li>Document checklist support</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>📞 Consultation Options</h3>
        <ul>
          <li>Phone Call (within 30 minutes)</li>
          <li>WhatsApp Support</li>
          <li>Email Guidance</li>
        </ul>
      </div>

      <div className="info-box">
        <h3>🕒 Working Hours</h3>
        <p>Monday – Saturday: 9:00 AM – 8:00 PM</p>
        <p>Sunday: Emergency support only</p>
      </div>

      <button className="btn btn-primary btn-large">
        Request a Call Back
      </button>
    </div>
  );
};

export default FreeConsultation;
