import { Link } from 'react-router-dom';
import MfNav from './MfNav';
import './Hero.css';

const SHORTCUTS = [
  { to: '/ziwei/total', label: '오늘의 흐름', desc: '오늘 하루의 별 흐름' },
  { to: '/ziwei/total', label: '인생 타이밍', desc: '인생 전환의 타이밍' },
  { to: '/ziwei/business', label: '사업운 / 재물운', desc: '재물과 사업의 흐름' },
  { to: '/ziwei/love', label: '연애운 / 관계', desc: '인연과 관계의 방향' },
  { to: '/dashboard', label: 'AI 운세 리포트', desc: 'AI 맞춤 운세 분석' },
];

export default function Hero() {
  return (
    <div className="mf-home">
      <div className="mf-home__backdrop" aria-hidden="true">
        <img src="/hero/hero-bg.png" alt="" width={1024} height={576} decoding="async" />
      </div>
      <div className="mf-home__veil" aria-hidden="true" />

      <MfNav />

      <main className="mf-main">
        <section className="mf-hero">
          <p className="mf-hero__tag">
            <span className="mf-hero__rule" />
            <span>✦ 별의 흐름으로 당신의 운명을 읽다 ✦</span>
            <span className="mf-hero__rule" />
          </p>
          <h1 className="mf-hero__title">운명을 읽고, 전략을 선택하다</h1>
          <p className="mf-hero__lead">별과 시간, 공간의 흐름을 읽어 당신의 인생 지도를 완성합니다.</p>
        </section>

        <div className="mf-main__sections">
        <section className="mf-features" aria-label="주요 서비스">
          <Link to="/ziwei/intro" className="mf-card mf-card--ziwei">
            <div className="mf-card__bg" aria-hidden="true" />
            <div className="mf-card__shade" aria-hidden="true" />
            <div className="mf-card__body">
              <h2 className="mf-card__title">자미두수</h2>
              <p className="mf-card__en">ZI WEI DOU SHU</p>
              <div className="mf-card__rule" aria-hidden="true">
                <span /><span>✦</span><span />
              </div>
              <p className="mf-card__text">
                14주성의 배치를 통해 성격·재물·연애·직업·건강 등 인생 흐름과 전반점을 분석합니다.
              </p>
              <span className="mf-card__action">분석하기 &gt;</span>
            </div>
          </Link>

          <Link to="/qimen/intro" className="mf-card mf-card--qimen">
            <div className="mf-card__bg" aria-hidden="true" />
            <div className="mf-card__shade" aria-hidden="true" />
            <div className="mf-card__body">
              <h2 className="mf-card__title">기문둔갑</h2>
              <p className="mf-card__en">QI MEN DUN JIA</p>
              <div className="mf-card__rule" aria-hidden="true">
                <span /><span>✦</span><span />
              </div>
              <p className="mf-card__text">
                시간과 공간의 흐름으로 전략을 세우고 최선의 선택과 행동 타이밍을 제시합니다.
              </p>
              <span className="mf-card__action">분석하기 &gt;</span>
            </div>
          </Link>
        </section>

        <nav className="mf-shortcuts" aria-label="빠른 운세">
          {SHORTCUTS.map((item, index) => (
            <Link key={item.label} to={item.to} className="mf-shortcut">
              <span
                className="mf-shortcut__thumb"
                style={{ '--mf-thumb-pos': `${(index / (SHORTCUTS.length - 1)) * 100}%` }}
                aria-hidden="true"
              />
              <div className="mf-shortcut__body">
                <span className="mf-shortcut__label">{item.label}</span>
                <span className="mf-shortcut__desc">{item.desc}</span>
              </div>
              <span className="mf-shortcut__chev" aria-hidden="true">&gt;</span>
            </Link>
          ))}
        </nav>

        <section className="mf-banner">
          <span className="mf-banner__glow" aria-hidden="true" />
          <div className="mf-banner__copy">
            <p className="mf-banner__head">당신의 별은 이미 빛나고 있습니다.</p>
            <p className="mf-banner__sub">지금, 당신만의 운명 지도를 펼쳐보세요.</p>
          </div>
          <Link to="/dashboard" className="mf-banner__btn">나의 운명 지도 보기 &gt;</Link>
          <span className="mf-banner__moons" aria-hidden="true" />
        </section>
        </div>
      </main>
    </div>
  );
}
