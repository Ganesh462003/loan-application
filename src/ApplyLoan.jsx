import React, { useState } from "react";
import "./ApplyLoan.css";

const ApplyLoan = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    loanType: "",
    loanAmount: "",
    income: "",
    cibil: "",
    employment: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Loan Application Submitted Successfully!");
    console.log(formData);
  };

  return (
    <div className="apply-loan-container">
      <h2>Loan Application Form</h2>
      <p>Please fill in your details to apply for a loan</p>

      <form className="loan-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          required
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          required
          onChange={handleChange}
        />

        <input
          type="tel"
          name="mobile"
          placeholder="Mobile Number"
          required
          onChange={handleChange}
        />

        <select name="loanType" required onChange={handleChange}>
          <option value="">Select Loan Type</option>
          <option value="personal">Personal Loan</option>
          <option value="home">Home Loan</option>
          <option value="education">Education Loan</option>
          <option value="business">Business Loan</option>
          <option value="medical">Medical Loan</option>
        </select>

        <input
          type="number"
          name="loanAmount"
          placeholder="Loan Amount"
          required
          onChange={handleChange}
        />

        <input
          type="number"
          name="income"
          placeholder="Monthly Income"
          required
          onChange={handleChange}
        />

        <input
          type="number"
          name="cibil"
          placeholder="CIBIL Score"
          required
          onChange={handleChange}
        />

        <select name="employment" required onChange={handleChange}>
          <option value="">Employment Type</option>
          <option value="salaried">Salaried</option>
          <option value="self-employed">Self Employed</option>
          <option value="student">Student</option>
        </select>

        <button type="submit" className="btn btn-primary btn-full">
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default ApplyLoan;
