import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    emailAddress: '',
    password: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    
    const fallBackProfile = {
      fullName: 'Marry Doe',
      phoneNumber: 'Marry Doe',
      emailAddress: loginData.emailAddress || 'Marry Doe',
      companyName: 'Marry Doe',
      isAgency: 'no'
    };

    navigate('/account', { state: { userProfile: fallBackProfile } });
  };

  return (
    <div className="page-bg">
      <div className="app-container">
        <form onSubmit={handleLoginSubmit} className="login-form">
          <h1 className="login-title">Signin to your PopX account</h1>
          <p className="login-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>

          <div className="login-input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="emailAddress"
              value={loginData.emailAddress}
              onChange={handleInputChange}
              placeholder="Enter your email address"
              required 
            />
          </div>

          <div className="login-input-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              value={loginData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              required 
            />
          </div>

          <button type="submit" className="login-submit-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}