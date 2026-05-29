import { Link } from 'react-router-dom';
import MfNav from '../components/MfNav';
import '../components/Hero.css';
import './ZiweiIntro.css';

const STRIPS = {
  about: '/hero/ziwei-about-icons.png',
  feature: '/hero/ziwei-feature-icons.png',
  area: '/hero/ziwei-area-icons.png',
};

const ICON_RATIO = {
  lg: '1',
  md: '256 / 341',
  sm: '146 / 341',
};

const ABOUT_ITEMS = [
  {
    title: '타고난 운명 구조 분석',
    desc: '생년월일시의 별·궁 배치로 타고난 성향과 운명의 뼈대를 읽습니다.',
    index: 0,
  },
  {
    title: '14주성(주요 별)의 해석',
    desc: '자미·천기·태양 등 14주성의 의미와 상호 작용을 해석합니다.',
    index: 1,
  },
  {
    title: '삶의 전반적인 흐름 이해',
    desc: '대운·세운을 통해 인생 전환점과 흐름의 방향을 파악합니다.',
    index: 2,
  },
];

const FEATURES = [
  {
    title: '정확한 성향 분석',
    desc: '14주성과 보조 별의 배치로 성격·기질·재능을 입체적으로 파악합니다.',
    index: 0,
  },
  {
    title: '인생 흐름 예측',
    desc: '대운·세운·월운을 통해 인생 전환점과 중요한 시기를 읽어냅니다.',
    index: 1,
  },
  {
    title: '관계 패턴 이해',
    desc: '부처·부모·교우궁을 분석해 인연과 관계의 흐름을 이해합니다.',
    index: 2,
  },
  {
    title: '적성 & 직업 분석',
    desc: '관록·재백궁을 통해 적성에 맞는 직업과 재물의 방향을 제시합니다.',
    index: 3,
  },
];

const ANALYSIS_AREAS = [
  { label: '연애운', to: '/ziwei/love', index: 0 },
  { label: '직업운', to: '/ziwei/job', index: 1 },
  { label: '승진운', to: '/ziwei/job', index: 2 },
  { label: '시험합격운', to: '/ziwei/total', index: 3 },
  { label: '사업운', to: '/ziwei/business', index: 4 },
  { label: '개업운', to: '/ziwei/business', index: 5 },
  { label: '계약운', to: '/ziwei/total', index: 6 },
];

function ZiIcon({ strip, index, count, variant = 'md' }) {
  const pos = count <= 1 ? '0%' : `${(index / (count - 1)) * 100}%`;

  return (
    <span
      className={`zi-icon zi-icon--${variant}`}
      style={{
        '--zi-strip': `url('${strip}')`,
        '--zi-pos': pos,
        '--zi-count': count,
        '--zi-ratio': ICON_RATIO[variant],
      }}
      aria-hidden="true"
    />
  );
}

function SectionTitle({ id, children }) {
  return (
    <h2 id={id} className="zi-section-title zi-section-title--center zi-section-title--decorated">
      <span className="zi-section-title__rule" aria-hidden="true" />
      <span>{children}</span>
      <span className="zi-section-title__rule" aria-hidden="true" />
    </h2>
  );
}

export default function ZiweiIntro() {
  return (
    <div className="zi-page">
      <div className="zi-page__backdrop" aria-hidden="true">
        <img src="/hero/ziwei-intro-bg.png" alt="" decoding="async" />
      </div>
      <div className="zi-page__veil" aria-hidden="true" />

      <MfNav />

      <div className="zi-page__inner">
        <header className="zi-hero">
          <div className="zi-hero__copy">
            <h1 className="zi-hero__title">자미두수</h1>
            <p className="zi-hero__en">
              <span className="zi-hero__rule" />
              <span>ZI WEI DOU SHU</span>
              <span className="zi-hero__rule" />
            </p>
            <p className="zi-hero__tag">✦ 별의 흐름으로 당신의 운명을 읽다 ✦</p>
            <p className="zi-hero__desc">
              자미두수는 태어난 순간의 별·궁·성 배치를 바탕으로
              <br />
              타고난 운명과 인생 흐름을 분석하는 동양 점성술입니다.
            </p>
          </div>
          <div className="zi-hero__visual" aria-hidden="true">
            <div className="zi-hero__visual-glow" />
            <img src="/hero/ziwei-intro-hero.png" alt="" decoding="async" />
          </div>
        </header>

        <section className="zi-about-wrap" aria-labelledby="zi-about-title">
          <SectionTitle id="zi-about-title">자미두수란?</SectionTitle>
          <ul className="zi-about__grid">
            {ABOUT_ITEMS.map((item) => (
              <li key={item.title} className="zi-card-row zi-panel">
                <ZiIcon strip={STRIPS.about} index={item.index} count={ABOUT_ITEMS.length} variant="lg" />
                <div className="zi-card-row__body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="zi-features-wrap" aria-labelledby="zi-features-title">
          <SectionTitle id="zi-features-title">자미두수의 특징</SectionTitle>
          <ul className="zi-features">
            {FEATURES.map((item) => (
              <li key={item.title} className="zi-card-row zi-panel">
                <ZiIcon strip={STRIPS.feature} index={item.index} count={FEATURES.length} variant="md" />
                <div className="zi-card-row__body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="zi-areas-wrap" aria-labelledby="zi-areas-title">
          <SectionTitle id="zi-areas-title">주요 분석 영역</SectionTitle>
          <ul className="zi-areas">
            {ANALYSIS_AREAS.map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="zi-area zi-panel">
                  <ZiIcon strip={STRIPS.area} index={item.index} count={ANALYSIS_AREAS.length} variant="sm" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="zi-banner zi-panel">
          <span className="zi-banner__glow" aria-hidden="true" />
          <div className="zi-banner__copy">
            <p className="zi-banner__head">당신의 별은 이미 빛나고 있습니다.</p>
            <p className="zi-banner__sub">지금, 자미두수로 당신만의 운명 지도를 펼쳐보세요.</p>
          </div>
          <Link to="/dashboard" className="zi-banner__btn">
            나의 운명 지도 보기 &gt;
          </Link>
          <span className="zi-banner__moons" aria-hidden="true" />
        </section>
      </div>
    </div>
  );
}
