import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import ApplyLoan from "./ApplyLoan";
import Advisor from "./Advisor";
import LearnMore from "./LearnMore";
// import ApplyLoan from "./ApplyLoan";
import LoanApplication from "./LoanApplication";
import LoanDetails from "./LoanDetails";
import Support from "./Support";
import LoanApplication2 from "./LoanApplication2";
import FreeConsultation from "./FreeConsultation";
import PreApproved from "./PreApproved";
import Careers from "./Careers";
import ApplyLoanInfo from "./ApplyLoanInfo";
import LoanOffers from "./LoanOffers";
import LoanApplicationForm from "./LoanApplicationForm";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";





// Home Page
import Home from "./pages/Home/Home";

// Main Pages
import About from "./pages/About/About";
import Contact from "./pages/contact/Contact";
import TrackApplication from "./pages/TrackApplication/TrackApplication";

// Auth Components
import Login from "./components/Login/Login";
import Cibil from "./components/Cibil/Cibil";

// Loan Products Page
import LoanProducts from "./pages/LoanProducts/LoanProducts";

// Individual Loan Pages
import PersonalLoan from "./pages/Loans/PersonalLoan/PersonalLoan";
import HomeLoan from "./pages/Loans/HomeLoan/HomeLoan";
import GoldLoan from "./pages/Loans/GoldLoan/GoldLoan";
import EducationLoan from "./pages/Loans/EducationLoan/EducationLoan";
import VehicleLoan from "./pages/Loans/VehicleLoan/VehicleLoan";
import BusinessLoan from "./pages/Loans/BusinessLoan/BusinessLoan";
import LoanAgainstProperty from "./pages/Loans/LoanAgainstProperty/LoanAgainstProperty";

function App() {
  return (
    <>
      <Navbar />
      
      <Routes>
        {/* Home Route */}
        <Route path="/" element={<Home />} />

        {/* Main Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/track" element={<TrackApplication />} />

        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/cibil" element={<Cibil />} />

        {/* Loan Products */}
        <Route path="/loans" element={<LoanProducts />} />

        {/* Individual Loan Pages */}
        <Route path="/personal-loan" element={<PersonalLoan />} />
        <Route path="/home-loan" element={<HomeLoan />} />
        <Route path="/gold-loan" element={<GoldLoan />} />
        <Route path="/education-loan" element={<EducationLoan />} />
        <Route path="/vehicle-loan" element={<VehicleLoan />} />
        <Route path="/business-loan" element={<BusinessLoan />} />
        <Route path="/loan-against-property" element={<LoanAgainstProperty />} />
        <Route path="/apply-loan" element={<ApplyLoan />} />
        <Route path="/learn-more" element={<LearnMore />} />
        <Route path="/call-advisor" element={<Advisor />} />
        <Route
          path="/loan-application/:loanId"
          element={<LoanApplication />}
        />
        <Route
          path="/loan-details/:loanId"
          element={<LoanDetails />}
        />
        <Route path="/support" element={<Support />} />
        <Route
          path="/loan-application-2"
          element={<LoanApplication2 />}
        />
        <Route
          path="/free-consultation"
          element={<FreeConsultation />}
        />
        <Route path="/pre-approved" element={<PreApproved />} />
        <Route path="/apply-loan-info" element={<ApplyLoanInfo />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/loan-offers" element={<LoanOffers />} />
        <Route
          path="/apply-loan"
          element={<LoanApplicationForm />}
        />
        <Route path="/" element={<Auth />} />
        <Route path="/admin" element={<Admin />} />

      </Routes>
      
    </>
  );
}

export default App;