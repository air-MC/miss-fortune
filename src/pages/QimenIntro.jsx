import { Link } from 'react-router-dom';
import MfNav from '../components/MfNav';
import '../components/Hero.css';
import './QimenIntro.css';

const STRIPS = {
  area: '/hero/qimen-area-icons.png',
  core: '/hero/qimen-core-icons.png',
};

const ICON_RATIO = {
  lg: '1',
  md: '1',
  sm: '146 / 341',
};

const ABOUT_ITEMS = [
  {
    title: '천·지·인·신의 원리',
    desc: '태어난 순간의 천·지·인·신 배치를 해석합니다.',
    icon: '/hero/qimen-about-1.png',
  },
  {
    title: '시간과 방위의 분석',
    desc: '길한 방향과 피해야 할 방위를 제시합니다.',
    icon: '/hero/qimen-about-2.png',
  },
  {
    title: '팔문·구성·신 구조',
    desc: '8문·9성·8신의 조합으로 판을 읽습니다.',
    icon: '/hero/qimen-about-3.png',
  },
];

const FEATURES = [
  {
    title: '숨겨진 기회의 문',
    desc: '시·공간 속 기회와 위험을 포착합니다.',
    icon: '/hero/qimen-about-4.png',
  },
  {
    title: '피흉취길 전략',
    desc: '불리한 기운을 피하고 유리한 기운을 택합니다.',
    icon: '/hero/qimen-about-5.png',
  },
  {
    title: '전략적 행동 지침',
    desc: '중요한 결정의 최적 시기를 안내합니다.',
    icon: '/hero/qimen-about-6.png',
  },
  {
    title: '시공간 전략 설계',
    desc: '사업·투자·인생의 최적 선택을 돕습니다.',
    icon: '/hero/qimen-about-1.png',
  },
];

const CORE_ITEMS = [
  { title: '8문 (八門)', desc: '열림과 닫힘, 행동의 방향', index: 0 },
  { title: '9성 (九星)', desc: '에너지와 기운의 흐름', index: 1 },
  { title: '8신 (八神)', desc: '길흉과 보호의 기운', index: 2 },
];

const ANALYSIS_AREAS = [
  { label: '연애운', to: '/qimen/match', index: 0 },
  { label: '직업운', to: '/qimen/job', index: 1 },
  { label: '승진운', to: '/qimen/job', index: 2 },
  { label: '시험합격운', to: '/qimen/total', index: 3 },
  { label: '사업운', to: '/qimen/business', index: 4 },
  { label: '개업운', to: '/qimen/business', index: 5 },
  { label: '계약운', to: '/qimen/total', index: 6 },
];

function QmIcon({ strip, index, count, variant = 'md' }) {
  const pos = count <= 1 ? '0%' : `${(index / (count - 1)) * 100}%`;

  return (
    <span
      className={`qm-icon qm-icon--${variant}`}
      style={{
        '--qm-strip': `url('${strip}')`,
        '--qm-pos': pos,
        '--qm-count': count,
        '--qm-ratio': ICON_RATIO[variant],
      }}
      aria-hidden="true"
    />
  );
}

function SectionTitle({ id, children }) {
  return (
    <h2 id={id} className="qm-section-title qm-section-title--center qm-section-title--decorated">
      <span className="qm-section-title__rule" aria-hidden="true" />
      <span>{children}</span>
      <span className="qm-section-title__rule" aria-hidden="true" />
    </h2>
  );
}

export default function QimenIntro() {
  return (
    <div className="qm-page">
      <div className="qm-page__backdrop" aria-hidden="true">
        <img src="/hero/qimen-intro-bg.png" alt="" decoding="async" />
      </div>
      <div className="qm-page__veil" aria-hidden="true" />

      <MfNav />

      <div className="qm-page__inner">
        <header className="qm-hero">
          <div className="qm-hero__copy">
            <h1 className="qm-hero__title">기문둔갑</h1>
            <p className="qm-hero__en">
              <span className="qm-hero__rule" />
              <span>QI MEN DUN JIA</span>
              <span className="qm-hero__rule" />
            </p>
            <p className="qm-hero__tag">✦ 시간과 공간의 흐름으로 전략을 선택하다 ✦</p>
            <p className="qm-hero__desc">
              기문둔갑은 고대 병가·제자백가의 최고 전략으로,
              <br />
              시간과 공간의 흐름을 읽어 사업·투자·인생의 최적 선택을 돕습니다.
            </p>
          </div>
          <div className="qm-hero__visual" aria-hidden="true">
            <div className="qm-hero__visual-glow" />
            <img src="/hero/qimen-intro-hero.png" alt="" decoding="async" />
          </div>
        </header>

        <section className="qm-about-wrap" aria-labelledby="qm-about-title">
          <SectionTitle id="qm-about-title">기문둔갑이란?</SectionTitle>
          <ul className="qm-about__grid">
            {ABOUT_ITEMS.map((item) => (
              <li key={item.title} className="qm-card-row qm-panel">
                <img className="qm-card-row__icon" src={item.icon} alt="" decoding="async" />
                <div className="qm-card-row__body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="qm-features-wrap" aria-labelledby="qm-features-title">
          <SectionTitle id="qm-features-title">기문둔갑의 특징</SectionTitle>
          <ul className="qm-features">
            {FEATURES.map((item) => (
              <li key={item.title} className="qm-card-row qm-panel">
                <img className="qm-card-row__icon qm-card-row__icon--md" src={item.icon} alt="" decoding="async" />
                <div className="qm-card-row__body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="qm-core-wrap" aria-labelledby="qm-core-title">
          <SectionTitle id="qm-core-title">기문둔갑의 핵심 구조</SectionTitle>
          <ul className="qm-core">
            {CORE_ITEMS.map((item) => (
              <li key={item.title} className="qm-card-row qm-panel">
                <QmIcon strip={STRIPS.core} index={item.index} count={CORE_ITEMS.length} variant="lg" />
                <div className="qm-card-row__body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="qm-areas-wrap" aria-labelledby="qm-areas-title">
          <SectionTitle id="qm-areas-title">주요 분석 영역</SectionTitle>
          <ul className="qm-areas">
            {ANALYSIS_AREAS.map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="qm-area qm-panel">
                  <QmIcon strip={STRIPS.area} index={item.index} count={ANALYSIS_AREAS.length} variant="sm" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="qm-banner qm-panel">
          <span className="qm-banner__glow" aria-hidden="true" />
          <div className="qm-banner__copy">
            <p className="qm-banner__head">올바른 타이밍, 올바른 방향이 성공을 만듭니다.</p>
            <p className="qm-banner__sub">기문둔갑으로 당신의 전략을 완성하세요.</p>
          </div>
          <Link to="/dashboard" className="qm-banner__btn">
            오늘의 전략 확인하기 &gt;
          </Link>
          <span className="qm-banner__moons" aria-hidden="true" />
        </section>
      </div>
    </div>
  );
}
