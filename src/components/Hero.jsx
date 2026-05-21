import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      
      {/* Decorative Floating Elements */}
      <div className="hero-floating-left glass-card animate-float">
        <div className="floating-icon">✨</div>
        <h4>자미두수</h4>
        <p>인생의 전체적인 운명 지도</p>
      </div>

      <div className="hero-floating-right glass-card animate-float-delayed">
        <div className="floating-icon">🧭</div>
        <h4>기문둔갑</h4>
        <p>명확한 해결책과 운명의 나침반</p>
      </div>

      <div className="container hero-content animate-fade-in">
        <h1 className="hero-title text-gradient">운명을 읽고 미래를 여는 곳</h1>
        <p className="hero-subtitle">미스 포춘에서 고대의 지혜로 깊이 있는 통찰을 만나보세요.</p>
        <div className="hero-actions">
          <a href="#reservation" className="btn-gold">상담 예약하기</a>
          <a href="#intro" className="btn-primary">자세히 알아보기</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
