import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const closeDropdown = () => setActiveDropdown(null);

  return (
    <header className="main-header">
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
        
        <div className="nav-item">
          {/* Main page reservation jump, or if on subpage it scrolls down naturally if we handle hash, but since we are multi-page, we can just link to homepage hash or /#reservation. We'll link to /#reservation */}
          <a href="/#reservation" className="nav-link highlight">예약하기</a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
