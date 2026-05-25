import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const initialFormData = {
  name: '',
  email: '',
  password: '',
  phone: '',
  gender: '여',
  calendarType: '양력',
  sajuDate: '',
  isLeapMonth: false,
  birthTimeUnknown: false,
  birthHour: '',
  birthMinute: '',
  birthTimezone: 'Asia/Seoul',
  occupation: '',
  workType: '직장인',
  primaryConcern: '재정',
  investmentStatus: '없음',
  relationshipStatus: '미입력',
  hasChildren: '미입력',
  recentChanges: []
};

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => {
      const nextState = { ...prev, [name]: nextValue };

      if (name === 'calendarType' && value === '양력') {
        nextState.isLeapMonth = false;
      }

      if (name === 'birthTimeUnknown' && checked) {
        nextState.birthHour = '';
        nextState.birthMinute = '';
      }

      return nextState;
    });
  };

  const handleRecentChangeToggle = (value) => {
    setFormData((prev) => {
      const nextChanges = prev.recentChanges.includes(value)
        ? prev.recentChanges.filter((item) => item !== value)
        : [...prev.recentChanges, value];

      return { ...prev, recentChanges: nextChanges };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const birthHour = formData.birthTimeUnknown || formData.birthHour === '' ? null : Number(formData.birthHour);
      const birthMinute = formData.birthTimeUnknown || formData.birthMinute === '' ? null : Number(formData.birthMinute);
      const payload = {
        ...formData,
        birthHour,
        birthMinute,
        sajuTime: formData.birthTimeUnknown
          ? '모름'
          : `${String(birthHour).padStart(2, '0')}:${String(birthMinute).padStart(2, '0')}`
      };

      const response = await fetch('http://localhost:5005/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (parseError) {
        throw new Error(
          `백엔드 서버와 통신할 수 없습니다 (서버 꺼짐 또는 포트 연결 실패). 터미널에 node server.js 가 켜져 있는지 확인해주세요. (응답: ${text.substring(0, 50)})`,
          { cause: parseError }
        );
      }
      
      if (!response.ok) throw new Error(data.error || '알 수 없는 오류가 발생했습니다.');
      
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/dashboard');
      window.location.reload();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '100px', paddingBottom: '100px', display: 'flex', justifyContent: 'center' }}>
      <div className="glass-card" style={{ maxWidth: '600px', width: '100%', padding: '3rem' }}>
        <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '1rem' }}>회원가입</h2>
        <p style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--color-text-muted)' }}>가입 시 정확한 사주 정보를 입력해 주시면, 맞춤형 AI 운세를 받아보실 수 있습니다.</p>
        
        {error && <p style={{ color: '#ff6b6b', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" name="name" onChange={handleChange} required placeholder="이름" />
          <input type="email" name="email" onChange={handleChange} required placeholder="이메일" />
          <input type="password" name="password" onChange={handleChange} required placeholder="비밀번호" />
          <input type="tel" name="phone" onChange={handleChange} required placeholder="연락처" />
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <select name="gender" onChange={handleChange} style={{ flex: 1 }}>
              <option value="여">여성</option>
              <option value="남">남성</option>
            </select>
            <select name="calendarType" onChange={handleChange} style={{ flex: 1 }}>
              <option value="양력">양력</option>
              <option value="음력">음력</option>
            </select>
            <input type="date" name="sajuDate" onChange={handleChange} required style={{ flex: 2 }} />
          </div>

          {formData.calendarType === '음력' && (
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--color-text-muted)' }}>
              <input
                type="checkbox"
                name="isLeapMonth"
                checked={formData.isLeapMonth}
                onChange={handleChange}
                style={{ width: 'auto', marginBottom: 0 }}
              />
              윤달 출생입니다
            </label>
          )}

          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <strong style={{ display: 'block', marginBottom: '0.2rem' }}>출생 시간</strong>
                <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                  실제 시각으로 입력할수록 만세력 정밀도가 높아집니다.
                </span>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--color-text-muted)' }}>
                <input
                  type="checkbox"
                  name="birthTimeUnknown"
                  checked={formData.birthTimeUnknown}
                  onChange={handleChange}
                  style={{ width: 'auto', marginBottom: 0 }}
                />
                시간을 모릅니다
              </label>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <input
                type="number"
                name="birthHour"
                min="0"
                max="23"
                placeholder="시 (0-23)"
                value={formData.birthHour}
                onChange={handleChange}
                disabled={formData.birthTimeUnknown}
                required={!formData.birthTimeUnknown}
              />
              <input
                type="number"
                name="birthMinute"
                min="0"
                max="59"
                placeholder="분 (0-59)"
                value={formData.birthMinute}
                onChange={handleChange}
                disabled={formData.birthTimeUnknown}
                required={!formData.birthTimeUnknown}
              />
              <input
                type="text"
                name="birthTimezone"
                value={formData.birthTimezone}
                onChange={handleChange}
                placeholder="Asia/Seoul"
                style={{ flex: 1.2 }}
              />
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.25rem', borderRadius: '12px' }}>
            <div style={{ marginBottom: '1rem' }}>
              <strong style={{ display: 'block', marginBottom: '0.25rem' }}>현실 정보</strong>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                무엇으로 고생하고 무엇으로 돈이 움직이는지 더 좁게 짚기 위한 정보입니다.
              </span>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <input
                type="text"
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                placeholder="직업 또는 업종"
              />
              <select name="workType" value={formData.workType} onChange={handleChange}>
                <option value="직장인">직장인</option>
                <option value="사업/자영업">사업/자영업</option>
                <option value="프리랜서">프리랜서</option>
                <option value="무직/휴직">무직/휴직</option>
                <option value="학생">학생</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <select name="primaryConcern" value={formData.primaryConcern} onChange={handleChange}>
                <option value="재정">가장 큰 고민: 재정</option>
                <option value="일/진로">가장 큰 고민: 일/진로</option>
                <option value="관계">가장 큰 고민: 관계</option>
                <option value="건강">가장 큰 고민: 건강</option>
                <option value="가족">가장 큰 고민: 가족</option>
              </select>
              <select name="investmentStatus" value={formData.investmentStatus} onChange={handleChange}>
                <option value="없음">투자 없음</option>
                <option value="소액 투자 중">소액 투자 중</option>
                <option value="주식/코인 비중 큼">주식/코인 비중 큼</option>
                <option value="부동산/대출 이슈 있음">부동산/대출 이슈 있음</option>
                <option value="사업 자금 운용 중">사업 자금 운용 중</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <select name="relationshipStatus" value={formData.relationshipStatus} onChange={handleChange}>
                <option value="미입력">연애/결혼 상태 미입력</option>
                <option value="미혼">미혼</option>
                <option value="연애 중">연애 중</option>
                <option value="기혼">기혼</option>
                <option value="이혼/별거">이혼/별거</option>
              </select>
              <select name="hasChildren" value={formData.hasChildren} onChange={handleChange}>
                <option value="미입력">자녀 여부 미입력</option>
                <option value="없음">자녀 없음</option>
                <option value="있음">자녀 있음</option>
              </select>
            </div>

            <div style={{ marginTop: '0.75rem' }}>
              <span style={{ display: 'block', marginBottom: '0.6rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                최근 1년 안의 큰 변화
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.6rem 1rem' }}>
                {['이직/퇴사', '사업 확장/축소', '이사/거주 변화', '큰 지출/대출', '연애/이별', '가족 문제', '건강 이슈'].map((item) => (
                  <label key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)' }}>
                    <input
                      type="checkbox"
                      checked={formData.recentChanges.includes(item)}
                      onChange={() => handleRecentChangeToggle(item)}
                      style={{ width: 'auto', marginBottom: 0 }}
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>가입 완료 및 내 사주 저장</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
