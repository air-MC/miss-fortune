import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ServicePage from './pages/ServicePage';
import ZiweiIntro from './pages/ZiweiIntro';
import QimenIntro from './pages/QimenIntro';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';

// Component to handle scrolling to #hash links on route change
const ScrollToHash = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const element = document.getElementById(location.hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return null;
};

const App = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isZiweiIntro = location.pathname === '/ziwei/intro';
  const isQimenIntro = location.pathname === '/qimen/intro';
  const isIntroPage = isZiweiIntro || isQimenIntro;

  return (
    <div
      className={`app-container${isHome ? ' app-container--home' : ''}${isZiweiIntro ? ' app-container--ziwei' : ''}${isQimenIntro ? ' app-container--qimen' : ''}`}
    >
      <ScrollToHash />
      <Header className={isHome || isIntroPage ? 'header--home' : ''} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ziwei/intro" element={<ZiweiIntro />} />
          <Route path="/qimen/intro" element={<QimenIntro />} />
          <Route path="/:category/:subTopic?" element={<ServicePage />} />
        </Routes>
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        borderTop: '1px solid var(--glass-border)',
        marginTop: '2rem',
        opacity: 0.7
      }}>
        <p>&copy; {new Date().getFullYear()} Miss-Fortune. All rights reserved.</p>
        <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>자미두수 & 기문둔갑 전문 상담</p>
      </footer>
    </div>
  );
};

export default App;
