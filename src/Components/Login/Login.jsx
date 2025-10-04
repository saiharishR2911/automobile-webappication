import React, { useState } from 'react';
import './Login.css';

const Login = ({ onClose }) => {
  const [loginType, setLoginType] = useState('user'); // 'user' or 'admin'
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`${loginType} Login:`, formData);
    // Handle login logic here
    alert(`${loginType} login attempted with email: ${formData.email}`);
  };

  const handleTypeChange = (type) => {
    setLoginType(type);
    setFormData({ email: '', password: '' }); // Reset form when switching
  };

  return (
    <div className="login-overlay">
      <div className="login-container">
        <div className="login-header">
          <h2>Login to AutoHub</h2>
          <button className="close-btn" onClick={onClose}>�</button>
        </div>

        {/* Login Type Selector */}
        <div className="login-type-selector">
          <button 
            className={`type-btn ${loginType === 'user' ? 'active' : ''}`}
            onClick={() => handleTypeChange('user')}
          >
            ?? User Login
          </button>
          <button 
            className={`type-btn ${loginType === 'admin' ? 'active' : ''}`}
            onClick={() => handleTypeChange('admin')}
          >
            ?? Admin Login
          </button>
        </div>

        {/* Login Form */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">
              {loginType === 'admin' ? 'Admin Email' : 'Email Address'}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder={loginType === 'admin' ? 'admin@autohub.com' : 'your@email.com'}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox" />
              Remember me
            </label>
            <a href="#" className="forgot-password">Forgot Password?</a>
          </div>

          <button type="submit" className="login-submit-btn">
            {loginType === 'admin' ? 'Admin Login' : 'User Login'}
          </button>
        </form>

        {loginType === 'user' && (
          <div className="signup-link">
            <p>Don't have an account? <a href="#">Sign up here</a></p>
          </div>
        )}

        {loginType === 'admin' && (
          <div className="admin-info">
            <p className="admin-note">
              ?? Admin access only. Contact system administrator for credentials.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;