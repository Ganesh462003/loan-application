import React from 'react';
import './About.css';
import { useNavigate } from "react-router-dom";

const About = () => {
  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      bio: '20+ years in banking and finance',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Priya Sharma',
      role: 'Chief Financial Officer',
      bio: 'Former VP at HDFC Bank',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Amit Patel',
      role: 'Chief Technology Officer',
      bio: 'Ex-Google, Fintech expert',
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Neha Verma',
      role: 'Head of Operations',
      bio: '15 years in loan processing',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
    }
  ];

  const milestones = [
    { year: '2010', title: 'Founded', description: 'Started with personal loans' },
    { year: '2013', title: 'Expansion', description: 'Launched home and auto loans' },
    { year: '2016', title: 'Digital Platform', description: 'Full online application process' },
    { year: '2019', title: '1M Customers', description: 'Reached milestone of 1 million customers' },
    { year: '2022', title: '₹5000Cr+', description: 'Total loans disbursed' },
    { year: '2023', title: 'Awards', description: 'Best Digital Lender Award' }
    
  ];

  const values = [
    {
      icon: '🤝',
      title: 'Trust & Transparency',
      description: 'No hidden charges, clear terms, complete transparency in all dealings.'
    },
    {
      icon: '⚡',
      title: 'Speed & Efficiency',
      title: 'Quick approvals and disbursals when you need them the most.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'Leveraging technology to simplify lending processes.'
    },
    {
      icon: '❤️',
      title: 'Customer First',
      description: 'Your financial well-being is our top priority.'
    },
    {
      icon: '🔒',
      title: 'Security',
      description: 'Bank-level security for all your financial data.'
    },
    {
      icon: '🌱',
      title: 'Growth',
      description: 'Helping customers grow financially with smart solutions.'
    }
    
  ];
  const navigate = useNavigate();


  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About <span className="highlight">LoanPro</span></h1>
          <p className="hero-subtitle">Your trusted financial partner since 2010</p>
          <p className="hero-description">
            We've revolutionized the lending industry by making loans accessible,
            transparent, and hassle-free for millions of Indians.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>
                To empower individuals and businesses with accessible, affordable,
                and transparent financial solutions that fuel growth and prosperity.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">👁️</div>
              <h2>Our Vision</h2>
              <p>
                To be India's most trusted digital lending platform, transforming
                lives through innovative financial products and exceptional service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <h2>Our Journey</h2>
            <p className="story-text">
              Founded in 2010 by Rajesh Kumar, LoanPro started with a simple mission:
              to make borrowing easy and transparent. What began as a small startup
              offering personal loans has grown into one of India's leading digital
              lending platforms.
            </p>
            <p className="story-text">
              We recognized early that traditional banking processes were cumbersome
              and time-consuming. By leveraging technology and data analytics, we
              streamlined loan applications, reduced processing times from weeks to
              minutes, and made credit accessible to millions who were underserved
              by conventional banks.
            </p>
          </div>
          <div className="story-image">
            <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Our Office" />
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="milestones-section">
        <div className="container">
          <h2 className="section-title">Milestones</h2>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className={`milestone ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="milestone-content">
                  <div className="year">{milestone.year}</div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Values</h2>
          <p className="section-subtitle">The principles that guide everything we do</p>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Leadership Team</h2>
          <p className="section-subtitle">Meet the people behind our success</p>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                  <div className="team-overlay">
                    <p>{member.bio}</p>
                  </div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p className="role">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">1M+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">₹5000Cr+</div>
              <div className="stat-label">Loans Disbursed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Customer Satisfaction</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24</div>
              <div className="stat-label">Hours Average Disbursal</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <h2>Join Our Growing Family</h2>
          <p>Be part of the success story. Apply for a loan today!</p>
          <div className="cta-buttons">
            <div className="cta-buttons">
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigate("/apply-loan-info")}
              >
                <i className="fas fa-rocket"></i>
                Apply for Loan
              </button>

              <button
                type="button"
                className="btn-outline"
                onClick={() => navigate("/careers")}
              >
                <i className="fas fa-briefcase"></i>
                Careers
              </button>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default About;