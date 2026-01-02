import React from "react";
import "./LearnMore.css";

const LearnMore = () => {
  return (
    <div className="learn-more-page">
      <div className="container">
        <h1>About QuickLoanPro</h1>
        <p className="subtitle">
          Transparent, fast, and secure loan solutions tailored for you
        </p>

        <section className="info-section">
          <h2>📌 Who We Are</h2>
          <p>
            QuickLoanPro is a trusted digital lending platform providing personal,
            home, education, business, and medical loans with instant approvals
            and competitive interest rates.
          </p>
        </section>

        <section className="info-section">
          <h2>💼 Loan Products We Offer</h2>
          <ul>
            <li>Personal Loans</li>
            <li>Home & Home Equity Loans</li>
            <li>Education Loans</li>
            <li>Business Loans</li>
            <li>Medical Emergency Loans</li>
          </ul>
        </section>

        <section className="info-section">
          <h2>⚡ Why Choose Us?</h2>
          <ul>
            <li>Instant eligibility check</li>
            <li>No collateral required</li>
            <li>Flexible EMI options</li>
            <li>Low interest rates</li>
            <li>24/7 customer support</li>
          </ul>
        </section>

        <section className="info-section">
          <h2>🔒 Security & Privacy</h2>
          <p>
            We use bank-grade 256-bit encryption to protect your personal and
            financial data. Your information is never shared without consent.
          </p>
        </section>

        <div className="learn-more-cta">
          <a href="/apply-loan" className="btn btn-primary">
            Apply for a Loan
          </a>
        </div>
      </div>
    </div>
  );
};

export default LearnMore;
