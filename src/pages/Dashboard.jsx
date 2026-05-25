import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const formatFortuneBlocks = (content = '') =>
  content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, index) => {
      const headingMatch = block.match(/^(?:#{1,6}\s*)?\[(.+)\]$/);
      if (headingMatch) {
        return { type: 'heading', text: headingMatch[1], key: `${headingMatch[1]}-${index}` };
      }

      const markdownHeadingMatch = block.match(/^#{1,6}\s+(.+)$/);
      if (markdownHeadingMatch) {
        return { type: 'heading', text: markdownHeadingMatch[1], key: `${markdownHeadingMatch[1]}-${index}` };
      }

      return { type: 'paragraph', text: block, key: `paragraph-${index}` };
    });

const loadStoredUser = () => {
  const savedUser = localStorage.getItem('user');
  if (!savedUser) return null;

  try {
    return JSON.parse(savedUser);
  } catch {
    localStorage.removeItem('user');
    return null;
  }
};

const formatUserBirthTime = (user) => {
  if (user.birthTimeUnknown) return '시간 미상';
  if (Number.isInteger(user.birthHour) && Number.isInteger(user.birthMinute)) {
    return `${String(user.birthHour).padStart(2, '0')}:${String(user.birthMinute).padStart(2, '0')}`;
  }
  return user.sajuTime || '모름';
};

const formatProfileSummary = (user) => {
  const parts = [
    user.workType,
    user.occupation,
    user.primaryConcern && `주관심사 ${user.primaryConcern}`,
    user.investmentStatus && `투자 ${user.investmentStatus}`
  ].filter(Boolean);

  return parts.join(' | ');
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => loadStoredUser());
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [navigate, user]);

  const handleGenerate = async (type) => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('http://localhost:5005/api/fortune/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, type })
      });
      
      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (parseError) {
        throw new Error(
          `서버 연결 오류입니다. 백엔드 서버가 실행 중인지 확인해주세요. (응답: ${text.substring(0, 50)})`,
          { cause: parseError }
        );
      }
      
      if (!response.ok) throw new Error(data.error || '운세 생성 중 오류가 발생했습니다.');
      
      setResult(data.result);
      
      // Update local storage user fortunes
      const updatedUser = { ...user, fortunes: [...user.fortunes, data.result] };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  if (!user) return null;

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 className="text-gradient">마이페이지</h2>
        <button onClick={handleLogout} className="btn-outline" style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}>로그아웃</button>
      </div>

      <div className="glass-card" style={{ marginBottom: '2rem', padding: '2rem' }}>
        <h3>{user.name} 님의 사주 정보</h3>
        <p style={{ marginTop: '0.5rem', color: 'var(--color-text-muted)' }}>
          {user.gender ? `${user.gender}성 | ` : ''}
          {user.calendarType}{user.isLeapMonth ? ' 윤달' : ''} | {user.sajuDate} | {formatUserBirthTime(user)}
        </p>
        <p style={{ marginTop: '0.4rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
          기준 시간대: {user.birthTimezone || 'Asia/Seoul'}
        </p>
        {formatProfileSummary(user) && (
          <p style={{ marginTop: '0.4rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            {formatProfileSummary(user)}
          </p>
        )}
        <p style={{ marginTop: '1rem', color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
          자극적인 단정보다 현재 흐름과 실천 조언 중심으로 해석해드립니다.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
        <button 
          onClick={() => handleGenerate('ziwei')} 
          className="btn-primary" 
          disabled={loading}
          style={{ flex: 1, padding: '1.5rem' }}
        >
          {loading ? 'AI 분석 중...' : '자미두수 리포트 보기'}
        </button>
        <button 
          onClick={() => handleGenerate('qimen')} 
          className="btn-gold" 
          disabled={loading}
          style={{ flex: 1, padding: '1.5rem' }}
        >
          {loading ? 'AI 분석 중...' : '기문둔갑 솔루션 보기'}
        </button>
      </div>

      {error && <div className="glass-card" style={{ border: '1px solid #ff6b6b', padding: '1rem', marginBottom: '2rem', color: '#ff6b6b' }}>{error}</div>}

      {result && (
        <div className="glass-card animate-fade-in" style={{ padding: '3rem', border: '1px solid var(--color-primary-light)' }}>
          <h3 className="text-gradient" style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>{result.type}</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>분석 일시: {new Date(result.date).toLocaleString()}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {formatFortuneBlocks(result.content).map((block) => (
              block.type === 'heading' ? (
                <h4 key={block.key} style={{ color: 'var(--color-gold-light)', fontSize: '1.1rem', marginTop: '0.5rem' }}>
                  {block.text}
                </h4>
              ) : (
                <p key={block.key} style={{ whiteSpace: 'pre-line', lineHeight: '1.85', fontSize: '1.05rem', color: 'var(--color-text-main)' }}>
                  {block.text}
                </p>
              )
            ))}
          </div>
        </div>
      )}

      {user.fortunes && user.fortunes.length > 0 && !result && (
        <div style={{ marginTop: '3rem' }}>
          <h3>이전 운세 기록</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            {user.fortunes.map(f => (
              <div key={f.id} className="glass-card" style={{ padding: '1.5rem', cursor: 'pointer' }} onClick={() => setResult(f)}>
                <h4 style={{ color: 'var(--color-gold)' }}>{f.type}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{new Date(f.date).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
