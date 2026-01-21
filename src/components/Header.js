import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <h1 className="header-title">
          <span className="header-icon">📚</span>
          Library Management System
        </h1>
        <p className="header-subtitle">Manage your library collection efficiently</p>
      </div>
    </header>
  );
};

export default Header;






