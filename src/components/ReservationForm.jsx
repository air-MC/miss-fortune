import { useState } from 'react';
import './ReservationForm.css';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    gender: '여',
    sajuDate: '',
    calendarType: '양력',
    isLeapMonth: false,
    birthHour: '',
    birthMinute: '',
    birthTimeUnknown: false
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, send data to backend here.
    console.log('Reservation Data:', formData);
    setIsSubmitted(true);
  };

  return (
    <section id="reservation" className="reservation-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">상담 예약 신청</h2>
          <p className="section-subtitle">성함과 사주(생년월일시)를 남겨주시면, 확인 후 연락드리겠습니다.</p>
        </div>

        <div className="form-wrapper glass-card">
          {isSubmitted ? (
            <div className="success-message">
              <h3>예약 신청이 완료되었습니다!</h3>
              <p>빠른 시일 내에 기재해주신 연락처로 예약 확정 안내를 드리겠습니다.</p>
              <button className="btn-primary" onClick={() => setIsSubmitted(false)}>새로운 예약하기</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="reservation-form">
              <div className="form-group">
                <label htmlFor="name">성함 (Name)</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="홍길동" />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">연락처 (Phone)</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required placeholder="010-0000-0000" />
              </div>

              <div className="form-row">
                <div className="form-group half">
                  <label htmlFor="gender">성별</label>
                  <select id="gender" name="gender" value={formData.gender} onChange={handleChange} required>
                    <option value="여">여성</option>
                    <option value="남">남성</option>
                  </select>
                </div>
                <div className="form-group half">
                  <label htmlFor="calendarType">양력/음력</label>
                  <select id="calendarType" name="calendarType" value={formData.calendarType} onChange={handleChange}>
                    <option value="양력">양력</option>
                    <option value="음력">음력</option>
                  </select>
                </div>
                <div className="form-group half">
                  <label htmlFor="sajuDate">생년월일 (Birth Date)</label>
                  <input type="date" id="sajuDate" name="sajuDate" value={formData.sajuDate} onChange={handleChange} required />
                </div>
              </div>

              {formData.calendarType === '음력' && (
                <div className="form-group">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <input
                      type="checkbox"
                      name="isLeapMonth"
                      checked={formData.isLeapMonth}
                      onChange={handleChange}
                      style={{ width: 'auto', marginBottom: 0 }}
                    />
                    윤달 출생
                  </label>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="birthHour">태어난 시간 (Birth Time)</label>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <input
                    type="number"
                    id="birthHour"
                    name="birthHour"
                    min="0"
                    max="23"
                    value={formData.birthHour}
                    onChange={handleChange}
                    placeholder="시"
                    disabled={formData.birthTimeUnknown}
                    required={!formData.birthTimeUnknown}
                  />
                  <input
                    type="number"
                    name="birthMinute"
                    min="0"
                    max="59"
                    value={formData.birthMinute}
                    onChange={handleChange}
                    placeholder="분"
                    disabled={formData.birthTimeUnknown}
                    required={!formData.birthTimeUnknown}
                  />
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <input
                    type="checkbox"
                    name="birthTimeUnknown"
                    checked={formData.birthTimeUnknown}
                    onChange={handleChange}
                    style={{ width: 'auto', marginBottom: 0 }}
                  />
                  시간을 모름
                </label>
              </div>

              <button type="submit" className="btn-gold submit-btn">예약 신청하기</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReservationForm;
