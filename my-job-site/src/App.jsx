import React from 'react';
import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import ProfessionalSignup from './ProfessionalSignup'; 

function SelectionPage() {
  return (
    <div className="app-container">
      <header className="hero-header">
        <div className="logo-brand">
          <img src="/THE-LOGO.png" alt="JobConnect" className="logo-icon" />
          <span className="logo-name">JobConnect</span>
        </div>
        
        <div className="header-content">
          <p className="network-label">ALGERIA'S PROFESSIONAL NETWORK</p>
          <h1 className="hero-title">How would you like <br /> to get started?</h1>
          <p className="hero-subtitle">
            Select the profile that best describes you. <br />
            You can always expand your access later.
          </p>
        </div>
      </header>

      <div className="cards-wrapper">
        
        <div className="selection-card">
          <div className="card-icon-box pro-bg">
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="17" cy="10" r="5" fill="#1b2d52" opacity="0.85"/>
              <path d="M8 28 C8 21.4 12.0 18 17 18 C22.0 18 26 21.4 26 28" fill="#1b2d52" opacity="0.85"/>
              <path d="M22 26 L26 22 L30 24" stroke="#96192c" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="26" cy="22" r="1.4" fill="#96192c"/>
            </svg>
          </div>
          <div className="card-header-info">
            <span className="step-count">01 / 02</span>
            <span className="role-label">I AM A</span>
            <h2 className="role-main-title">Professional</h2>
          </div>
          <p className="role-description">A skilled individual ready to build a verified presence, attract opportunities, and grow a professional reputation across Algeria.</p>
          <ul className="check-list">
            <li><span className="check-mark">✓</span> Build a verified skill profile</li>
            <li><span className="check-mark">✓</span> Offer services across all 69 wilayas</li>
            <li><span className="check-mark">✓</span> Apply to jobs or receive direct requests</li>
            <li><span className="check-mark">✓</span> Earn reviews and build public reputation</li>
          </ul>
          
          
          <Link to="/professional-signup" className="card-link-wrapper">
            <button className="continue-btn pro-btn">
              Continue as Professional <span>→</span>
            </button>
          </Link>
        </div>

       
        <div className="selection-card">
          <div className="card-icon-box biz-bg">
            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="14" width="22" height="16" rx="1.5" fill="#96192c" opacity="0.85"/>
              <path d="M4 14 L17 5 L30 14" fill="#96192c" opacity="0.6" stroke="#96192c" stroke-width="0.5"/>
              <rect x="13.5" y="21" width="7" height="9" rx="1" fill="#f7f5f1"/>
              <rect x="8" y="17" width="5" height="4" rx="0.8" fill="rgba(247, 245, 241, 0.55)"/>
              <rect x="21" y="17" width="5" height="4" rx="0.8" fill="rgba(247, 245, 241, 0.55)"/>
              <line x1="17" y1="2" x2="17" y2="6" stroke="#96192c" stroke-width="1.4" stroke-linecap="round"/>
              <path d="M17 2 L22 3.8 L17 5.5Z" fill="#b5902e"/>
            </svg>
          </div>
          <div className="card-header-info">
            <span className="step-count">02 / 02</span>
            <span className="role-label">I REPRESENT A</span>
            <h2 className="role-main-title">Business</h2>
          </div>
          <p className="role-description">An organization looking to hire employees, discover freelance talent, and build a trusted presence on Algeria's professional network.</p>
          <ul className="check-list">
            <li><span className="check-mark">✓</span> Post job openings and manage applicants</li>
            <li><span className="check-mark">✓</span> Browse and search verified professionals</li>
            <li><span className="check-mark">✓</span> Commission freelancers for specific projects</li>
            <li><span className="check-mark">✓</span> Build a verified enterprise profile</li>
          </ul>
          
          <button className="continue-btn biz-btn">Continue as Business <span>→</span></button>
        </div>
      </div>

      <footer className="footer-note">
        Already have an account? <Link to="/signin">Sign in</Link>
      </footer>
    </div>
  );
}


function App() {
  return (
    <Routes>
      <Route path="/" element={<SelectionPage />} />
      <Route path="/professional-signup" element={<ProfessionalSignup />} />
    </Routes>
  );
}

export default App;