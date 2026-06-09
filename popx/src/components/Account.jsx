import React from 'react';

export default function Account() {
  return (
    <div className="page-bg">
      <div className="app-container">
        <div className="account-header-bar">
          <h1 className="account-header-title">Account Settings</h1>
        </div>

        <div className="profile-card-block">
          <div className="avatar-wrapper-relative">
            <div className="avatar-ellipse-114"></div>
            <div className="avatar-icon-overlay"></div>
          </div>
          
          <div className="profile-text-section">
            <h2 className="profile-title-name">Marry Doe</h2>
            <p className="profile-subtitle-email">Marry@Gmail.Com</p>
          </div>
        </div>

        <p className="account-description-block">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
        </p>
      </div>
    </div>
  );
}