import React from 'react';
import './BusinessLogin.css';

const BusinessLogin = ({ onBack }) => {
  return (
    <div className="login-container">
      <div className="login-box">
        {/* زر العودة الذي يفعّل وظيفة التغيير في App.jsx */}
        <button className="back-link" onClick={onBack}>
          ← Back to Home
        </button>

        <div className="login-header">
          <div className="business-icon">🏢</div>
          <h2>Business Login</h2>
          <p>Sign in to your business account</p>
        </div>

        <div className="social-login">
          <button className="social-btn">Continue with Google</button>
          <button className="social-btn">Continue with Apple</button>
        </div>

        <div className="divider"><span>or</span></div>

        <form className="login-form" onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <label>Business Email</label>
            <input type="email" placeholder="contact@company.com" />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" />
          </div>
          <button type="submit" className="signin-btn">Sign In</button>
        </form>

        <p className="signup-text">
          Don't have an account? <a href="#">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default BusinessLogin;