import { Link, useLocation } from 'react-router-dom';

function PersonIcon() {
  return (
    <svg className="mf-nav__person" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function MfNav() {
  const { pathname } = useLocation();
  const user = typeof window !== 'undefined' ? localStorage.getItem('user') : null;

  const isHome = pathname === '/';
  const isZiwei = pathname.startsWith('/ziwei');
  const isQimen = pathname.startsWith('/qimen');

  return (
    <header className="mf-nav">
      <Link to="/" className="mf-nav__brand">
        <span className="mf-nav__crown" aria-hidden="true">♛</span>
        <span className="mf-nav__name">MISS FORTUNE</span>
      </Link>

      <nav className="mf-nav__links" aria-label="주 메뉴">
        <Link to="/" className={isHome ? 'mf-nav__link mf-nav__link--on' : 'mf-nav__link'}>홈</Link>
        <Link to="/ziwei/intro" className={isZiwei ? 'mf-nav__link mf-nav__link--on' : 'mf-nav__link'}>자미두수</Link>
        <Link to="/qimen/intro" className={isQimen ? 'mf-nav__link mf-nav__link--on' : 'mf-nav__link'}>기문둔갑</Link>
        <Link to="/dashboard" className="mf-nav__link">운세 리포트</Link>
        <Link to="/#community" className="mf-nav__link">커뮤니티</Link>
      </nav>

      <div className="mf-nav__account">
        {user ? (
          <Link to="/dashboard" className="mf-nav__login">
            <PersonIcon />
            <span>마이페이지</span>
          </Link>
        ) : (
          <>
            <Link to="/login" className="mf-nav__login">
              <PersonIcon />
              <span>로그인</span>
            </Link>
            <Link to="/signup" className="mf-nav__signup">회원가입</Link>
          </>
        )}
      </div>
    </header>
  );
}
