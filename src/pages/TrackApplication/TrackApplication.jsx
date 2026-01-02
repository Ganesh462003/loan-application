import React, { useState } from 'react';
import './TrackApplication.css';

const TrackApplication = () => {
  const [applicationId, setApplicationId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const mockApplications = [
    {
      id: 'LP20231215001',
      status: 'approved',
      statusText: 'Loan Approved',
      amount: '₹5,00,000',
      type: 'Personal Loan',
      appliedDate: '2023-12-15',
      approvedDate: '2023-12-18',
      disbursedDate: '2023-12-20',
      emi: '₹12,345',
      tenure: '48 months',
      interestRate: '12.5%',
      nextStep: 'Amount will be disbursed within 24 hours',
      documents: ['PAN Card', 'Aadhaar Card', 'Salary Slips', 'Bank Statements'],
      timeline: [
        { date: '2023-12-15', status: 'Application Submitted', completed: true },
        { date: '2023-12-16', status: 'Document Verification', completed: true },
        { date: '2023-12-17', status: 'Credit Check', completed: true },
        { date: '2023-12-18', status: 'Loan Approved', completed: true },
        { date: '2023-12-19', status: 'Agreement Signing', completed: false },
        { date: '2023-12-20', status: 'Amount Disbursed', completed: false }
      ]
    },
    {
      id: 'LP20231212001',
      status: 'processing',
      statusText: 'Under Processing',
      amount: '₹25,00,000',
      type: 'Home Loan',
      appliedDate: '2023-12-12',
      estimatedDate: '2023-12-25',
      nextStep: 'Property verification scheduled for tomorrow',
      documents: ['PAN Card', 'Aadhaar Card', 'Property Documents', 'Income Proof'],
      timeline: [
        { date: '2023-12-12', status: 'Application Submitted', completed: true },
        { date: '2023-12-13', status: 'Document Collection', completed: true },
        { date: '2023-12-14', status: 'Initial Screening', completed: true },
        { date: '2023-12-15', status: 'Property Verification', completed: false },
        { date: '2023-12-20', status: 'Technical Valuation', completed: false },
        { date: '2023-12-25', status: 'Final Approval', completed: false }
      ]
    },
    {
      id: 'LP20231210001',
      status: 'pending',
      statusText: 'Document Verification',
      amount: '₹2,00,000',
      type: 'Gold Loan',
      appliedDate: '2023-12-10',
      nextStep: 'Please upload missing documents',
      pendingDocuments: ['Gold Purity Certificate', 'Photographs of Gold'],
      timeline: [
        { date: '2023-12-10', status: 'Application Submitted', completed: true },
        { date: '2023-12-11', status: 'Gold Valuation', completed: true },
        { date: '2023-12-12', status: 'Document Verification', completed: false },
        { date: '2023-12-13', status: 'Final Approval', completed: false },
        { date: '2023-12-14', status: 'Amount Disbursed', completed: false }
      ]
    }
  ];

  const handleTrack = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setTrackingData(null);

    // Simulate API call
    setTimeout(() => {
      const foundApp = mockApplications.find(app => 
        app.id === applicationId || applicationId.includes('LP')
      );

      if (foundApp) {
        setTrackingData(foundApp);
      } else {
        setError('Application not found. Please check your Application ID.');
      }
      setIsLoading(false);
    }, 1500);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'approved': return '#4CAF50';
      case 'processing': return '#FF9800';
      case 'pending': return '#F44336';
      default: return '#667eea';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'approved': return 'fas fa-check-circle';
      case 'processing': return 'fas fa-sync-alt fa-spin';
      case 'pending': return 'fas fa-clock';
      default: return 'fas fa-info-circle';
    }
  };

  return (
    <div className="track-page">
      {/* Hero Section */}
      <section className="track-hero">
        <div className="container">
          <h1>Track Your <span className="highlight">Loan Application</span></h1>
          <p className="hero-subtitle">Real-time updates on your loan application status</p>
          <p className="hero-description">
            Enter your Application ID to check the current status, next steps, and estimated timeline.
          </p>
        </div>
      </section>

      {/* Track Form */}
      <section className="track-form-section">
        <div className="container">
          <div className="track-card">
            <div className="track-header">
              <h2><i className="fas fa-search"></i> Check Application Status</h2>
              <p>Track your loan application in real-time</p>
            </div>

            <form onSubmit={handleTrack} className="track-form">
              <div className="form-group">
                <label htmlFor="applicationId">
                  <i className="fas fa-file-alt"></i> Application ID *
                </label>
                <input
                  type="text"
                  id="applicationId"
                  value={applicationId}
                  onChange={(e) => setApplicationId(e.target.value.toUpperCase())}
                  placeholder="Enter your Application ID (e.g., LP20231215001)"
                  required
                />
                <small>Find your Application ID in the email/SMS we sent you</small>
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber">
                  <i className="fas fa-phone"></i> Registered Mobile Number
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter registered mobile number"
                />
              </div>

              {error && (
                <div className="error-message">
                  <i className="fas fa-exclamation-circle"></i>
                  {error}
                </div>
              )}

              <button type="submit" className="track-btn" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Tracking...
                  </>
                ) : (
                  <>
                    <i className="fas fa-search"></i>
                    Track Application
                  </>
                )}
              </button>

              <div className="help-links">
                <a href="#forgot-id" className="help-link">
                  <i className="fas fa-question-circle"></i>
                  Forgot Application ID?
                </a>
                <a href="#contact" className="help-link">
                  <i className="fas fa-headset"></i>
                  Need Help?
                </a>
              </div>
            </form>

            <div className="sample-ids">
              <h4>Sample Application IDs for Testing:</h4>
              <div className="sample-list">
                {mockApplications.map((app, index) => (
                  <button
                    key={index}
                    className="sample-id"
                    onClick={() => setApplicationId(app.id)}
                  >
                    {app.id} ({app.type})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      {trackingData && (
        <section className="results-section">
          <div className="container">
            <div className="status-card">
              <div className="status-header">
                <div className="status-info">
                  <h2>Application Status</h2>
                  <div className="application-id">ID: {trackingData.id}</div>
                </div>
                <div 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(trackingData.status) }}
                >
                  <i className={getStatusIcon(trackingData.status)}></i>
                  {trackingData.statusText}
                </div>
              </div>

              <div className="loan-details">
                <h3>Loan Details</h3>
                <div className="details-grid">
                  <div className="detail-item">
                    <span className="label">Loan Type</span>
                    <span className="value">{trackingData.type}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Loan Amount</span>
                    <span className="value">{trackingData.amount}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Applied Date</span>
                    <span className="value">{trackingData.appliedDate}</span>
                  </div>
                  {trackingData.approvedDate && (
                    <div className="detail-item">
                      <span className="label">Approved Date</span>
                      <span className="value">{trackingData.approvedDate}</span>
                    </div>
                  )}
                  {trackingData.emi && (
                    <div className="detail-item">
                      <span className="label">Monthly EMI</span>
                      <span className="value">{trackingData.emi}</span>
                    </div>
                  )}
                  {trackingData.tenure && (
                    <div className="detail-item">
                      <span className="label">Tenure</span>
                      <span className="value">{trackingData.tenure}</span>
                    </div>
                  )}
                  {trackingData.interestRate && (
                    <div className="detail-item">
                      <span className="label">Interest Rate</span>
                      <span className="value">{trackingData.interestRate}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Timeline */}
              <div className="timeline-section">
                <h3>Application Timeline</h3>
                <div className="timeline">
                  {trackingData.timeline.map((step, index) => (
                    <div key={index} className="timeline-step">
                      <div className="step-icon">
                        {step.completed ? (
                          <i className="fas fa-check-circle"></i>
                        ) : (
                          <i className="fas fa-circle"></i>
                        )}
                      </div>
                      <div className="step-content">
                        <h4>{step.status}</h4>
                        <p>{step.date}</p>
                      </div>
                      {index < trackingData.timeline.length - 1 && (
                        <div className="step-connector"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Steps */}
              <div className="next-steps">
                <h3>
                  <i className="fas fa-arrow-right"></i>
                  Next Steps
                </h3>
                <p>{trackingData.nextStep}</p>
                
                {trackingData.pendingDocuments && (
                  <div className="pending-docs">
                    <h4>Pending Documents:</h4>
                    <ul>
                      {trackingData.pendingDocuments.map((doc, index) => (
                        <li key={index}>
                          <i className="fas fa-exclamation-circle"></i>
                          {doc}
                        </li>
                      ))}
                    </ul>
                    <button className="upload-btn">
                      <i className="fas fa-upload"></i>
                      Upload Documents
                    </button>
                  </div>
                )}
              </div>

              {/* Documents */}
              <div className="documents-section">
                <h3>Required Documents</h3>
                <div className="documents-grid">
                  {trackingData.documents?.map((doc, index) => (
                    <div key={index} className="document-card">
                      <div className="doc-icon">
                        <i className="fas fa-file-pdf"></i>
                      </div>
                      <div className="doc-info">
                        <h4>{doc}</h4>
                        <span className="doc-status submitted">
                          <i className="fas fa-check"></i>
                          Submitted
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support */}
              <div className="support-section">
                <h3>Need Assistance?</h3>
                <div className="support-options">
                  <div className="support-option">
                    <i className="fas fa-headset"></i>
                    <h4>Customer Support</h4>
                    <p>1800-123-4567</p>
                    <button className="support-btn">Call Now</button>
                  </div>
                  <div className="support-option">
                    <i className="fas fa-envelope"></i>
                    <h4>Email Support</h4>
                    <p>support@loanpro.com</p>
                    <button className="support-btn">Send Email</button>
                  </div>
                  <div className="support-option">
                    <i className="fas fa-comments"></i>
                    <h4>Live Chat</h4>
                    <p>Available 24/7</p>
                    <button className="support-btn">Start Chat</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="track-faq">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>How long does it take to process a loan application?</h3>
              <p>Personal loans: 24-48 hours, Home loans: 7-15 days, Business loans: 3-7 days, Gold loans: 2-4 hours.</p>
            </div>
            <div className="faq-item">
              <h3>What if I forgot my Application ID?</h3>
              <p>Check your email/SMS for the confirmation message or call our customer support with your registered mobile number.</p>
            </div>
            <div className="faq-item">
              <h3>Can I speed up my application process?</h3>
              <p>Yes, ensure all documents are clear and complete. You can also contact your loan officer for expedited processing.</p>
            </div>
            <div className="faq-item">
              <h3>What does "Under Processing" mean?</h3>
              <p>Your application is being reviewed by our credit team. We'll notify you once a decision is made.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="track-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Apply for a New Loan</h2>
            <p>Quick approval and instant tracking for new applications</p>
            <div className="cta-buttons">
              <button className="btn-primary">
                <i className="fas fa-file-alt"></i>
                Apply Now
              </button>
              <button className="btn-outline">
                <i className="fas fa-download"></i>
                Download App
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrackApplication;