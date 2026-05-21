import React, { useState } from 'react';
import './ReservationForm.css';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    sajuDate: '',
    calendarType: '양력',
    sajuTime: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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
                  <label htmlFor="calendarType">양력/음력</label>
                  <select id="calendarType" name="calendarType" value={formData.calendarType} onChange={handleChange}>
                    <option value="양력">양력</option>
                    <option value="음력">음력</option>
                    <option value="윤달">윤달</option>
                  </select>
                </div>
                <div className="form-group half">
                  <label htmlFor="sajuDate">생년월일 (Birth Date)</label>
                  <input type="date" id="sajuDate" name="sajuDate" value={formData.sajuDate} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="sajuTime">태어난 시간 (Birth Time)</label>
                <select id="sajuTime" name="sajuTime" value={formData.sajuTime} onChange={handleChange} required>
                  <option value="">시간을 선택해주세요 (모를 경우 '모름' 선택)</option>
                  <option value="모름">모름</option>
                  <option value="자시">자시 (23:30 ~ 01:30)</option>
                  <option value="축시">축시 (01:30 ~ 03:30)</option>
                  <option value="인시">인시 (03:30 ~ 05:30)</option>
                  <option value="묘시">묘시 (05:30 ~ 07:30)</option>
                  <option value="진시">진시 (07:30 ~ 09:30)</option>
                  <option value="사시">사시 (09:30 ~ 11:30)</option>
                  <option value="오시">오시 (11:30 ~ 13:30)</option>
                  <option value="미시">미시 (13:30 ~ 15:30)</option>
                  <option value="신시">신시 (15:30 ~ 17:30)</option>
                  <option value="유시">유시 (17:30 ~ 19:30)</option>
                  <option value="술시">술시 (19:30 ~ 21:30)</option>
                  <option value="해시">해시 (21:30 ~ 23:30)</option>
                </select>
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
