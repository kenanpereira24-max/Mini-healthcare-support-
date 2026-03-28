import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-layout">
      <div className="hero-section">
        <h2>Connecting Care with Community</h2>
        <p>A dedicated platform bridging the gap between patients in need of support and compassionate volunteers ready to help.</p>
      </div>
      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">🩺</div>
          <h3>For Patients</h3>
          <p>Request confidential, free support for daily tasks, companionship, or navigation through the healthcare system.</p>
          <Link to="/patient" className="feature-link">Request Support →</Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🤝</div>
          <h3>For Volunteers</h3>
          <p>Give back to your local community. Sign up to offer your skills and make a tangible impact on someone's life.</p>
          <Link to="/volunteer" className="feature-link">Join the Team →</Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✉️</div>
          <h3>Get in Touch</h3>
          <p>Want to partner with us, donate, or just ask a question? Our support team is ready to assist you.</p>
          <Link to="/contact" className="feature-link">Contact Us →</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;