import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5005/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error(`백엔드 서버와 통신할 수 없습니다 (서버 꺼짐 또는 포트 연결 실패). 터미널에 node server.js 가 켜져 있는지 확인해주세요. (응답: ${text.substring(0, 50)})`);
      }
      
      if (!response.ok) throw new Error(data.error || '알 수 없는 오류가 발생했습니다.');
      
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/dashboard');
      window.location.reload(); // To update header state
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '120px', minHeight: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="glass-card" style={{ maxWidth: '400px', width: '100%', padding: '3rem' }}>
        <h2 className="text-gradient" style={{ textAlign: 'center', marginBottom: '2rem' }}>로그인</h2>
        {error && <p style={{ color: '#ff6b6b', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>이메일</label>
            <input type="email" name="email" onChange={handleChange} required placeholder="test@example.com" />
          </div>
          <div className="form-group">
            <label>비밀번호</label>
            <input type="password" name="password" onChange={handleChange} required />
          </div>
          <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: '1rem' }}>로그인</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
