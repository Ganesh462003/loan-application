import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoanProducts.css';

const LoanProducts = () => {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('all');

  const loanProducts = [
    {
      id: 'personal-loan',
      title: 'Personal Loan',
      description: 'Unsecured loans for any personal need with quick approval',
      amount: 'Up to ₹25 Lakhs',
      interest: '10.5% - 18% p.a.',
      tenure: '1 to 5 years',
      emi: 'Starting from ₹2,100/Lakh',
      features: ['No collateral required', 'Instant approval', 'Minimal documentation', 'Flexible tenure'],
      category: 'unsecured',
      processingTime: '24 hours',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'home-loan',
      title: 'Home Loan',
      description: 'Finance your dream home with attractive interest rates',
      amount: 'Up to ₹5 Crores',
      interest: '8.4% - 9.5% p.a.',
      tenure: 'Up to 30 years',
      emi: 'Starting from ₹850/Lakh',
      features: ['Pre-approved offers', 'Balance transfer facility', 'Top-up loan', 'Tax benefits'],
      category: 'secured',
      processingTime: '7-15 days',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'gold-loan',
      title: 'Gold Loan',
      description: 'Get instant cash against your gold ornaments',
      amount: 'Up to ₹50 Lakhs',
      interest: '7.5% - 14% p.a.',
      tenure: '3 months to 3 years',
      emi: 'Flexible repayment',
      features: ['Instant disbursal', 'Gold safe custody', 'No prepayment charges', 'Transparent valuation'],
      category: 'secured',
      processingTime: '2-4 hours',
      image: 'https://images.unsplash.com/photo-1613243555978-636c48dc653c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'education-loan',
      title: 'Education Loan',
      description: 'Invest in your future with education financing',
      amount: 'Up to ₹1.5 Crores',
      interest: '8.5% - 11% p.a.',
      tenure: 'Up to 15 years',
      emi: 'Moratorium period available',
      features: ['Covers tuition + expenses', 'Study abroad option', 'Grace period', 'Collateral free up to ₹7.5L'],
      category: 'secured',
      processingTime: '3-7 days',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'vehicle-loan',
      title: 'Vehicle Loan',
      description: 'Drive home your dream car/bike with easy financing',
      amount: 'Up to ₹1 Crore',
      interest: '7.5% - 12% p.a.',
      tenure: '1 to 7 years',
      emi: 'Starting from ₹1,800/Lakh',
      features: ['100% on-road funding', 'New & used vehicles', 'Quick processing', 'Insurance bundled'],
      category: 'secured',
      processingTime: '24-48 hours',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'business-loan',
      title: 'Business Loan',
      description: 'Fuel your business growth with working capital',
      amount: 'Up to ₹2 Crores',
      interest: '11% - 16% p.a.',
      tenure: '1 to 5 years',
      emi: 'Flexible repayment',
      features: ['Unsecured loans', 'Quick disbursal', 'No business vintage required', 'End-to-end online'],
      category: 'unsecured',
      processingTime: '48 hours',
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'property-loan',
      title: 'Loan Against Property',
      description: 'Leverage your property value for financial needs',
      amount: 'Up to ₹10 Crores',
      interest: '8.5% - 11% p.a.',
      tenure: 'Up to 20 years',
      emi: 'Starting from ₹950/Lakh',
      features: ['High loan amount', 'Long tenure', 'Low interest rates', 'Multiple end uses'],
      category: 'secured',
      processingTime: '7-10 days',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'agriculture-loan',
      title: 'Agriculture Loan',
      description: 'Financial support for farmers and agri-business',
      amount: 'Up to ₹50 Lakhs',
      interest: '4% - 9% p.a.',
      tenure: '1 to 15 years',
      emi: 'Crop cycle based',
      features: ['Subsidized interest', 'Crop insurance', 'Government schemes', 'Seasonal repayment'],
      category: 'secured',
      processingTime: '3-5 days',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Loans', icon: 'fas fa-list' },
    { id: 'secured', label: 'Secured Loans', icon: 'fas fa-shield-alt' },
    { id: 'unsecured', label: 'Unsecured Loans', icon: 'fas fa-unlock-alt' },
    { id: 'quick', label: 'Quick Disbursal', icon: 'fas fa-bolt' },
    { id: 'low-interest', label: 'Low Interest', icon: 'fas fa-percentage' }
  ];

  const filteredLoans = selectedFilter === 'all' ? loanProducts : 
    selectedFilter === 'secured' ? loanProducts.filter(loan => loan.category === 'secured') :
    selectedFilter === 'unsecured' ? loanProducts.filter(loan => loan.category === 'unsecured') :
    selectedFilter === 'quick' ? loanProducts.filter(loan => loan.processingTime.includes('hour') || loan.processingTime.includes('24')) :
    selectedFilter === 'low-interest' ? loanProducts.filter(loan => parseFloat(loan.interest.split('-')[0]) < 9) : loanProducts;

  const handleApplyNow = (loanId) => {
    navigate(`/${loanId}`);
  };

  const handleCompare = (loanId) => {
    // In real app, this would add to comparison list
    console.log(`Adding ${loanId} to comparison`);
  };

  return (
    <div className="loan-products-page">
      {/* Hero Section */}
      <section className="loans-hero">
        <div className="container">
          <h1>Explore Our <span className="highlight">Loan Products</span></h1>
          <p className="hero-subtitle">Find the perfect financing solution for your needs with competitive rates and flexible terms</p>
          
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <h3>15+</h3>
                <p>Loan Products</p>
              </div>
            </div>
            <div className="stat">
              <div className="stat-icon">💰</div>
              <div className="stat-content">
                <h3>₹5000+ Cr</h3>
                <p>Loan Disbursed</p>
              </div>
            </div>
            <div className="stat">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <h3>50,000+</h3>
                <p>Happy Customers</p>
              </div>
            </div>
            <div className="stat">
              <div className="stat-icon">⚡</div>
              <div className="stat-content">
                <h3>24 Hours</h3>
                <p>Quick Disbursal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="filters-section">
        <div className="container">
          <h2>Find Your Perfect Loan</h2>
          <p className="section-subtitle">Filter by your requirements</p>
          
          <div className="filters">
            {filters.map(filter => (
              <button
                key={filter.id}
                className={`filter-btn ${selectedFilter === filter.id ? 'active' : ''}`}
                onClick={() => setSelectedFilter(filter.id)}
              >
                <i className={filter.icon}></i>
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Loan Products Grid */}
      <section className="loan-products-section">
        <div className="container">
          <div className="products-header">
            <h2>Available Loan Products</h2>
            <p className="showing-count">Showing {filteredLoans.length} products</p>
          </div>

          <div className="loan-products-grid">
            {filteredLoans.map(loan => (
              <div key={loan.id} className="loan-product-card">
                <div className="card-badge">
                  {loan.category === 'secured' ? 'Secured' : 'Unsecured'}
                </div>
                
                <div className="loan-image">
                  <img src={loan.image} alt={loan.title} />
                  <div className="loan-overlay">
                    <button 
                      className="quick-view-btn"
                      onClick={() => handleApplyNow(loan.id)}
                    >
                      <i className="fas fa-eye"></i>
                      Quick View
                    </button>
                  </div>
                </div>

                <div className="loan-content">
                  <div className="loan-header">
                    <h3>{loan.title}</h3>
                    <div className="interest-rate">
                      <span className="rate">{loan.interest}</span>
                      <span className="label">Interest Rate</span>
                    </div>
                  </div>

                  <p className="loan-description">{loan.description}</p>

                  <div className="loan-details">
                    <div className="detail">
                      <i className="fas fa-rupee-sign"></i>
                      <div className="detail-info">
                        <span className="label">Loan Amount</span>
                        <span className="value">{loan.amount}</span>
                      </div>
                    </div>
                    <div className="detail">
                      <i className="fas fa-calendar-alt"></i>
                      <div className="detail-info">
                        <span className="label">Tenure</span>
                        <span className="value">{loan.tenure}</span>
                      </div>
                    </div>
                    <div className="detail">
                      <i className="fas fa-calculator"></i>
                      <div className="detail-info">
                        <span className="label">EMI</span>
                        <span className="value">{loan.emi}</span>
                      </div>
                    </div>
                    <div className="detail">
                      <i className="fas fa-clock"></i>
                      <div className="detail-info">
                        <span className="label">Processing Time</span>
                        <span className="value">{loan.processingTime}</span>
                      </div>
                    </div>
                  </div>

                  <div className="loan-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {loan.features.map((feature, index) => (
                        <li key={index}>
                          <i className="fas fa-check-circle"></i>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="loan-actions">
                    <button 
                      className="btn-apply"
                      onClick={() => handleApplyNow(loan.id)}
                    >
                      <i className="fas fa-file-alt"></i>
                      Apply Now
                    </button>
                    <button 
                      className="btn-details"
                      onClick={() => handleApplyNow(loan.id)}
                    >
                      <i className="fas fa-info-circle"></i>
                      View Details
                    </button>
                    <button 
                      className="btn-compare"
                      onClick={() => handleCompare(loan.id)}
                    >
                      <i className="fas fa-balance-scale"></i>
                      Compare
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="comparison-section">
        <div className="container">
          <h2 className="section-title">Loan Comparison</h2>
          <p className="section-subtitle">Compare different loan products side by side</p>
          
          <div className="comparison-table">
            <table>
              <thead>
                <tr>
                  <th>Loan Type</th>
                  <th>Interest Rate</th>
                  <th>Max Amount</th>
                  <th>Tenure</th>
                  <th>Processing Fee</th>
                  <th>Time to Disburse</th>
                  <th>Collateral</th>
                </tr>
              </thead>
              <tbody>
                {loanProducts.slice(0, 5).map(loan => (
                  <tr key={loan.id}>
                    <td>
                      <strong>{loan.title}</strong>
                    </td>
                    <td>
                      <span className="rate-badge">{loan.interest}</span>
                    </td>
                    <td>{loan.amount}</td>
                    <td>{loan.tenure}</td>
                    <td>0.5% - 2%</td>
                    <td>{loan.processingTime}</td>
                    <td>
                      <span className={`collateral-badge ${loan.category}`}>
                        {loan.category === 'secured' ? 'Yes' : 'No'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="container">
          <h2 className="section-title">Why Choose Our Loans?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>Quick Processing</h3>
              <p>Fast approval and disbursal within 24 hours for most loans</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-percentage"></i>
              </div>
              <h3>Low Interest Rates</h3>
              <p>Competitive rates starting from 7.5% for secured loans</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-file-alt"></i>
              </div>
              <h3>Minimal Documentation</h3>
              <p>Simple documentation process with digital submission</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>Dedicated Support</h3>
              <p>Personal loan officer for each application</p>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Calculator */}
      <section className="eligibility-section">
        <div className="container">
          <div className="eligibility-card">
            <div className="eligibility-content">
              <h2>Check Your Eligibility</h2>
              <p>Find out how much you can borrow in just 2 minutes</p>
              <div className="eligibility-features">
                <div className="feature">
                  <i className="fas fa-check-circle"></i>
                  <span>No impact on credit score</span>
                </div>
                <div className="feature">
                  <i className="fas fa-check-circle"></i>
                  <span>Instant results</span>
                </div>
                <div className="feature">
                  <i className="fas fa-check-circle"></i>
                  <span>Personalized offers</span>
                </div>
              </div>
              <button className="btn-check-eligibility">
                <i className="fas fa-calculator"></i>
                Check Eligibility Now
              </button>
            </div>
            <div className="eligibility-image">
              <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Eligibility Check" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="loans-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Apply?</h2>
            <p>Choose from our wide range of loan products and get instant approval</p>
            <div className="cta-buttons">
              <button className="btn-primary">
                <i className="fas fa-file-alt"></i>
                Apply for Loan
              </button>
              <button className="btn-outline">
                <i className="fas fa-phone-alt"></i>
                Talk to Advisor
              </button>
              <button className="btn-outline">
                <i className="fas fa-download"></i>
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoanProducts;