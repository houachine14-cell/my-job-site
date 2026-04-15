import React from 'react';
import { Link } from 'react-router-dom';
import './ProfessionalSignup.css';

function ProfessionalSignup() {
  return (
    <div className="signup-page-wrapper">
    
      <div className="sidebar-info">
        <div className="sidebar-logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="13" width="4" height="8" rx="1" fill="white"/>
            <rect x="10" y="8" width="4" height="13" rx="1" fill="white"/>
            <rect x="17" y="3" width="4" height="18" rx="1" fill="white"/>
          </svg>
          <span className="brand-name">JobConnect</span>
        </div>
        
        <p className="network-tag">ALGERIA'S PROFESSIONAL NETWORK</p>
        <p className="creating-account-tag">CREATING A PROFESSIONAL ACCOUNT</p>
        
        <h1 className="sidebar-main-title">Your next opportunity starts here.</h1>
        
        <ul className="sidebar-features-list">
          <li>Build a verified skill profile across 48 wilayas</li>
          <li>Apply to jobs or receive freelance requests directly</li>
          <li>Earn reviews and build a public reputation</li>
          <li>One profile — both employee and freelancer</li>
        </ul>
        
        <footer className="sidebar-footer">
          © 2026 JobConnect. All rights reserved.
        </footer>
      </div>

     
      <div className="signup-form-section">
        <div className="form-container">
          <Link to="/" className="back-link">← Back to Home</Link>
          
          <div className="role-selector">
            <button className="active-role">PROFESSIONAL</button>
            <button className="inactive-role" disabled>BUSINESS</button>
          </div>

          <div className="form-header">
            <span className="step-tag">● STEP 1 OF 2 — ACCOUNT</span>
            <h2>Create your account</h2>
            <p>Your login credentials. Used across the platform regardless of role.</p>
          </div>

          <form className="auth-form">
            <div className="input-field">
              <label>EMAIL ADDRESS</label>
              <input type="email" placeholder="you@example.com" required />
            </div>

            <div className="input-field">
              <label>PASSWORD</label>
              <input type="password" placeholder="At least 8 characters" required />
            </div>

            <button type="submit" className="submit-btn-pro">Continue →</button>
          </form>

          <p className="signin-prompt">
            Already have an account? <Link to="/signin">Sign in</Link>
          </p>
        </div>
      </div>

    </div>
  );
}

export default ProfessionalSignup; 