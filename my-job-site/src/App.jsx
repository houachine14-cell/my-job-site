import { useState } from 'react'
import './App.css'
import BusinessLogin from './BusinessLogin'

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [userType, setUserType] = useState('');

  const navigateToAuth = (type) => {
    setUserType(type);
    setCurrentPage('auth'); // ننتقل لصفحة الحساب أولاً
  };

  if (currentPage === 'auth') {
    return <BusinessLogin type={userType} onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="app-wrapper">
      <div className="hero-section">
        <h1>Professional Employment Platform</h1>
        <p>Connecting businesses with qualified professionals</p>
        {/* الزر الوحيد للدخول إذا كان يملك حساباً مسبقاً */}
        <button className="already-account" onClick={() => navigateToAuth('business')}>
          I already have an account
        </button>
      </div>

      <div className="cards-container">
        {/* كرت الشركات */}
        <div className="card biz-card">
          <div className="card-header">
            <span className="card-icon">🏢</span>
            <div className="card-title">
              <h3>For Businesses</h3>
              <small>Post job openings and find talent</small>
            </div>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>Commercial Register Verified</li>
              <li>Post Job Announcements</li>
              <li>Review Applications</li>
              <li>Manage Candidates efficiently</li>
            </ul>
            <button className="btn btn-primary" onClick={() => navigateToAuth('business')}>
              Get Started as Business
            </button>
          </div>
        </div>

        {/* كرت المحترفين */}
        <div className="card pro-card">
          <div className="card-header">
            <span className="card-icon">👤</span>
            <div className="card-title">
              <h3>For Professionals</h3>
              <small>Build your career and find jobs</small>
            </div>
          </div>
          <div className="card-body">
            <ul className="feature-list">
              <li>Browse Job Openings (Guest Mode)</li>
              <li>Easy Application Process</li>
              <li>Advanced Search & Filters</li>
              <li>Professional Profile Building</li>
            </ul>
            <button className="btn btn-primary" onClick={() => navigateToAuth('professional')}>
              Continue as Professional
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App