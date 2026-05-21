import React from 'react';
import './Introduction.css';

const Introduction = () => {
  return (
    <section id="intro" className="intro-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">당신의 운명을 마주하는 시간</h2>
          <p className="section-subtitle">고대의 지혜로 현재의 고민을 풀고 미래를 준비합니다.</p>
        </div>

        <div className="cards-grid">
          <div className="glass-card info-card">
            <div className="icon-wrapper">
              <img src="/ziwei_icon.png" alt="자미두수 아이콘" className="feature-icon" />
            </div>
            <h3>자미두수 (紫微斗數)</h3>
            <p>
              태어난 생년월일시를 바탕으로 하늘의 별자리 배치를 분석하여 개인의 성향, 운의 흐름, 인간관계 등을 상세하게 읽어내는 운명학입니다. 
              인생의 전체적인 지도를 그려 삶의 방향성을 제시합니다.
            </p>
          </div>

          <div className="glass-card info-card">
            <div className="icon-wrapper">
              <img src="/qimen_icon.png" alt="기문둔갑 아이콘" className="feature-icon" />
            </div>
            <h3>기문둔갑 (奇門遁甲)</h3>
            <p>
              시간과 공간의 에너지를 활용하여 현재 직면한 문제의 해결책을 찾고 길운을 맞이하는 방법을 제시하는 병법이자 점술입니다.
              중요한 결정을 앞두고 최적의 선택을 할 수 있도록 돕습니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
