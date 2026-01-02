import React from "react";
import { useNavigate } from "react-router-dom";
import LoanApplicationForm from "./LoanApplicationForm";
import "./LoanOffers.css";

const LoanOffers = () => {
    const navigate = useNavigate();

    const offers = [
        {
            bank: "HDFC Bank",
            interest: "10.5%",
            tenure: "5 Years",
            amount: "₹5,00,000"
        },
        {
            bank: "ICICI Bank",
            interest: "11.2%",
            tenure: "6 Years",
            amount: "₹7,50,000"
        },
        {
            bank: "Axis Bank",
            interest: "10.9%",
            tenure: "4 Years",
            amount: "₹4,00,000"
        }
    ];

    return (
        <div className="loan-offers-container">
            <h1>Available Loan Offers</h1>
            <p>Compare offers from top banks and NBFCs</p>

            {offers.map((offer, index) => (
                <div key={index} className="offer-card">
                    <h3>{offer.bank}</h3>
                    <p>Interest Rate: <strong>{offer.interest}</strong></p>
                    <p>Loan Amount: <strong>{offer.amount}</strong></p>
                    <p>Tenure: <strong>{offer.tenure}</strong></p>

                    <button
                        className="btn-apply"
                        onClick={() =>
                            navigate("/apply-loan", { state: offer })
                        }
                    >
                        Apply Now
                    </button>

                </div>
            ))}
        </div>
    );
};

export default LoanOffers;
