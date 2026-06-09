import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-bg">
      <div className="app-container">
        <div className="home-spacer"></div>
        <div className="home-content-wrapper">
          <h1 className="home-title">Welcome to popx</h1>
          <p className="home-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
          <button onClick={() => navigate('/signup')} className="home-btn-create">
            Create Account
          </button>
          <button onClick={() => navigate('/login')} className="home-btn-login">
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}