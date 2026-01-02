import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, NavLink } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loansDropdownOpen, setLoansDropdownOpen] = useState(false);
  const [mobileLoansDropdownOpen, setMobileLoansDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const dropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);

  const loanOptions = [
    { name: 'Personal Loan', icon: 'fa-user', path: '/personal-loan' },
    { name: 'Home Loan', icon: 'fa-home', path: '/home-loan' },
    { name: 'Gold Loan', icon: 'fa-gem', path: '/gold-loan' },
    { name: 'Education Loan', icon: 'fa-graduation-cap', path: '/education-loan' },
    { name: 'Vehicle Loan', icon: 'fa-car', path: '/vehicle-loan' },
    { name: 'Business Loan', icon: 'fa-briefcase', path: '/business-loan' },
    { name: 'Loan Against Property', icon: 'fa-landmark', path: '/loan-against-property' },
  ];

  const navItems = [
    { name: 'Home', icon: 'fa-home', path: '/', hasDropdown: false },
    { name: 'Loans', icon: 'fa-hand-holding-usd', path: '/loans', hasDropdown: true },
    { name: 'About', icon: 'fa-info-circle', path: '/about', hasDropdown: false },
    { name: 'Contact', icon: 'fa-envelope', path: '/contact', hasDropdown: false },
    { name: 'CIBIL Score', icon: 'fa-chart-line', path: '/cibil', hasDropdown: false },
    { name: 'Track Application', icon: 'fa-clipboard-list', path: '/track', hasDropdown: false },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setLoansDropdownOpen(false);
      }
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target)) {
        setMobileLoansDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleLoansDropdown = () => setLoansDropdownOpen(!loansDropdownOpen);
  const toggleMobileLoansDropdown = () => setMobileLoansDropdownOpen(!mobileLoansDropdownOpen);

  const handleAuthClick = () => {
    navigate("/login");
    setIsMenuOpen(false);
  };

  const handleLoanOptionClick = (path) => {
    navigate(path);
    setLoansDropdownOpen(false);
    setMobileLoansDropdownOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={() => navigate('/')}>
          <i className="fas fa-rupee-sign logo-icon"></i>
          <span className="logo-text">LOANPRO</span>
        </div>

        <div className="nav-links">
          {navItems.map((item) => (
            <div key={item.name} className={`nav-item ${item.hasDropdown ? 'has-dropdown' : ''}`}
              ref={item.name === 'Loans' ? dropdownRef : null}>
              {item.hasDropdown ? (
                <>
                  <button className={`nav-link dropdown-toggle ${loansDropdownOpen ? 'active' : ''}`}
                    onClick={toggleLoansDropdown}>
                    <i className={`fas ${item.icon}`}></i>
                    <span>{item.name}</span>
                    <i className={`fas ${loansDropdownOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                  </button>
                  
                  {loansDropdownOpen && (
                    <div className="dropdown-menu">
                      <div className="dropdown-header">
                        <i className="fas fa-hand-holding-usd"></i>
                        <h3>Loan Products</h3>
                      </div>
                      <div className="dropdown-grid">
                        {loanOptions.map((loan) => (
                          <button key={loan.name} className="dropdown-item"
                            onClick={() => handleLoanOptionClick(loan.path)}>
                            <div className="loan-icon"><i className={`fas ${loan.icon}`}></i></div>
                            <div className="loan-info">
                              <span className="loan-name">{loan.name}</span>
                              <span className="loan-arrow"><i className="fas fa-arrow-right"></i></span>
                            </div>
                          </button>
                        ))}
                      </div>
                      <button className="dropdown-view-all" onClick={() => handleLoanOptionClick('/loans')}>
                        <i className="fas fa-eye"></i> View All Loan Products
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <NavLink to={item.path} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
                  <i className={`fas ${item.icon}`}></i>
                  <span>{item.name}</span>
                </NavLink>
              )}
            </div>
          ))}
          
          <button onClick={handleAuthClick} className="auth-button">
            <i className="fas fa-sign-in-alt"></i>
            <span>Login / Sign Up</span>
          </button>
        </div>

        <button onClick={toggleMenu} className="menu-button">
          <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <div key={item.name} className={`mobile-nav-item ${item.hasDropdown ? 'has-dropdown' : ''}`}
            ref={item.name === 'Loans' ? mobileDropdownRef : null}>
            {item.hasDropdown ? (
              <>
                <button className="mobile-nav-link dropdown-toggle" onClick={toggleMobileLoansDropdown}>
                  <i className={`fas ${item.icon}`}></i>
                  <span>{item.name}</span>
                  <i className={`fas ${mobileLoansDropdownOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                </button>
                
                {mobileLoansDropdownOpen && (
                  <div className="mobile-dropdown-menu">
                    {loanOptions.map((loan) => (
                      <button key={loan.name} className="mobile-dropdown-item"
                        onClick={() => handleLoanOptionClick(loan.path)}>
                        <i className={`fas ${loan.icon}`}></i>
                        <span>{loan.name}</span>
                        <i className="fas fa-arrow-right"></i>
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink to={item.path} className={({isActive}) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}>
                <i className={`fas ${item.icon}`}></i>
                <span>{item.name}</span>
              </NavLink>
            )}
          </div>
        ))}
        
        <button onClick={handleAuthClick} className="mobile-auth-button">
          <i className="fas fa-sign-in-alt"></i>
          <span>Login / Sign Up</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;