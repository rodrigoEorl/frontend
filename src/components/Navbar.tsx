import React from 'react';

export const Navbar: React.FC = () => (
  <nav className="app-navbar" role="banner">
    <div className="navbar-inner">
      <a href="/" className="navbar-brand" aria-label="Inicio">
        <span className="brand-icon" aria-hidden="true">🚗</span>
        <span className="brand-text">Cars<strong>Manager</strong></span>
      </a>
    </div>
  </nav>
);
