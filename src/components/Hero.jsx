import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background-image"></div>
      <div className="hero-overlay"></div>
      
      {/* Decorative Light Effects */}
      <div className="hero-glow-purple"></div>
      <div className="hero-glow-gold"></div>

      <div className="container hero-container animate-fade-in">
        <div className="hero-main-card glass-card">
          <div className="hero-badge">프리미엄 운명학 컨설팅</div>
          
          <h1 className="hero-title">
            당신의 <span className="text-gradient">운명</span>을 읽고<br/>
            새로운 <span className="text-gradient">미래</span>를 엽니다
          </h1>
          
          <p className="hero-subtitle">
            자미두수와 기문둔갑의 깊이 있는 통찰로<br/>
            불확실한 내일에 명확한 해답을 제시합니다.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">10,000+</span>
              <span className="stat-label">누적 상담 건수</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">99.8%</span>
              <span className="stat-label">고객 만족도</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">15년+</span>
              <span className="stat-label">전문가의 깊이</span>
            </div>
          </div>

          <div className="hero-actions">
            <a href="/#reservation" className="btn-gold hero-btn">예약 신청하기</a>
            <a href="#intro" className="btn-primary hero-btn btn-outline">서비스 알아보기</a>
          </div>
        </div>

        {/* Wide Side-by-Side Features */}
        <div className="hero-wide-features">
          <div className="hero-wide-card glass-card">
            <div className="floating-icon">✨</div>
            <div className="floating-content">
              <h4>자미두수 명운</h4>
              <p>100여 개의 별자리가 그리는<br/>당신만의 완벽한 인생 지도</p>
            </div>
          </div>

          <div className="hero-wide-card glass-card">
            <div className="floating-icon">🧭</div>
            <div className="floating-content">
              <h4>기문둔갑 방위</h4>
              <p>우주 에너지를 활용한<br/>가장 확실한 문제 해결책</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
