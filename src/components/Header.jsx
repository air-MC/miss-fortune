import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = ({ className = '' }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  
  // Check if user is logged in
  const user = localStorage.getItem('user');

  const closeDropdown = () => setActiveDropdown(null);

  return (
    <header className={`main-header ${className}`.trim()}>
      <Link to="/" className="logo">MISS-FORTUNE</Link>
      
      <nav className="desktop-nav">
        <div 
          className="nav-item" 
          onMouseEnter={() => setActiveDropdown('ziwei')}
          onMouseLeave={closeDropdown}
        >
          <span className="nav-link">자미두수</span>
          {activeDropdown === 'ziwei' && (
            <div className="dropdown-menu glass-card">
              <Link to="/ziwei/intro" className="dropdown-item" onClick={closeDropdown}>자미두수란?</Link>
              <Link to="/ziwei/love" className="dropdown-item" onClick={closeDropdown}>연애운</Link>
              <Link to="/ziwei/business" className="dropdown-item" onClick={closeDropdown}>사업운</Link>
              <Link to="/ziwei/job" className="dropdown-item" onClick={closeDropdown}>직장운</Link>
              <Link to="/ziwei/match" className="dropdown-item" onClick={closeDropdown}>궁합</Link>
              <Link to="/ziwei/total" className="dropdown-item" onClick={closeDropdown}>종합</Link>
            </div>
          )}
        </div>

        <div 
          className="nav-item"
          onMouseEnter={() => setActiveDropdown('qimen')}
          onMouseLeave={closeDropdown}
        >
          <span className="nav-link">기문둔갑</span>
          {activeDropdown === 'qimen' && (
            <div className="dropdown-menu glass-card">
              <Link to="/qimen/intro" className="dropdown-item" onClick={closeDropdown}>기문둔갑이란?</Link>
              <Link to="/qimen/business" className="dropdown-item" onClick={closeDropdown}>사업운</Link>
              <Link to="/qimen/job" className="dropdown-item" onClick={closeDropdown}>직장운</Link>
              <Link to="/qimen/match" className="dropdown-item" onClick={closeDropdown}>궁합</Link>
              <Link to="/qimen/total" className="dropdown-item" onClick={closeDropdown}>종합</Link>
            </div>
          )}
        </div>

        <div className="nav-item">
          <Link to="/naming/intro" className="nav-link">작명서비스</Link>
        </div>
        
        {user ? (
          <div className="nav-item">
            <Link to="/dashboard" className="nav-link highlight">마이페이지 (AI 운세)</Link>
          </div>
        ) : (
          <>
            <div className="nav-item">
              <Link to="/login" className="nav-link">로그인</Link>
            </div>
            <div className="nav-item">
              <Link to="/signup" className="nav-link highlight">회원가입</Link>
            </div>
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;
