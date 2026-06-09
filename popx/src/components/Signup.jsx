import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: 'Marry Doe',
    phoneNumber: 'Marry Doe',
    emailAddress: 'Marry Doe',
    password: 'Marry Doe',
    companyName: 'Marry Doe',
    isAgency: 'no'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    navigate('/account', { state: { userProfile: formData } });
  };

  return (
    <div className="page-bg">
      <div className="app-container">
        <form onSubmit={handleSignupSubmit} className="signup-form">
          <h1 className="signup-title">Create your PopX account</h1>

          <div className="input-group">
            <label>Full Name*</label>
            <input 
              type="text" 
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="input-group">
            <label>Phone number*</label>
            <input 
              type="tel" 
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="input-group">
            <label>Email address*</label>
            <input 
              type="email" 
              name="emailAddress"
              value={formData.emailAddress}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="input-group">
            <label>Password*</label>
            <input 
              type="text" 
              name="password"
              value={formData.password}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="input-group">
            <label>Company name</label>
            <input 
              type="text" 
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>

          <div className="agency-section">
            <span className="agency-label">Are you an Agency?*</span>
            <div className="radio-group">
              <label className="radio-option">
                <input 
                  type="radio" 
                  name="isAgency" 
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                />
                <span className="radio-text">Yes</span>
              </label>
              <label className="radio-option">
                <input 
                  type="radio" 
                  name="isAgency" 
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                />
                <span className="radio-text">No</span>
              </label>
            </div>
          </div>

          <div className="form-spacer"></div>

          <button type="submit" className="signup-submit-btn">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}