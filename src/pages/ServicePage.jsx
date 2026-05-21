import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import ReservationForm from '../components/ReservationForm';
import './ServicePage.css';

const ServicePage = () => {
  const { category, subTopic } = useParams();

  const contentMap = {
    ziwei: {
      title: '자미두수 (紫微斗數)',
      intro: { subtitle: '자미두수란?', text: '태어난 생년월일시를 바탕으로 100여 개의 별자리 배치를 분석하여 인생의 전반적인 운의 흐름, 성향, 적성 등을 읽어내는 동양 최고의 운명학입니다. 자신의 명운을 명확히 이해하고 삶의 방향을 설정하는 데 큰 도움을 줍니다.' },
      love: { subtitle: '연애운', text: '자미두수의 부처궁과 홍란, 천희 등의 별을 통해 당신의 이상형, 연애 스타일, 그리고 인연이 닿는 시기를 섬세하게 분석합니다.' },
      business: { subtitle: '사업운', text: '재백궁과 관록궁을 통해 재물의 크기와 사업적 수완을 파악합니다. 언제 투자하고 언제 조심해야 하는지 정확한 시기를 제시합니다.' },
      job: { subtitle: '직장운', text: '관록궁을 중심으로 직장 내 승진운, 동료와의 관계, 적성에 맞는 직무를 분석하여 최적의 커리어 패스를 조언합니다.' },
      match: { subtitle: '궁합', text: '두 사람의 명반을 겹쳐보아 서로 상생하는 관계인지, 극하는 관계인지 분석합니다. 성격 차이를 극복하는 방법까지 제시합니다.' },
      total: { subtitle: '종합 운세', text: '명궁부터 12궁 전체를 유기적으로 해석하여 평생의 운로, 대운(10년 운), 세운(1년 운)을 종합적으로 통찰합니다.' }
    },
    qimen: {
      title: '기문둔갑 (奇門遁甲)',
      intro: { subtitle: '기문둔갑이란?', text: '시간과 공간의 우주 에너지를 활용하여 길한 방향과 흉한 방향을 구분하고, 나쁜 운을 피하여 좋은 운을 맞이하는(피흉취길) 고도의 방위학이자 점술입니다. 중요한 결정의 순간에 최적의 선택을 돕습니다.' },
      business: { subtitle: '사업 및 투자운', text: '사업장 이전, 오픈 시기, 중요한 계약이나 투자 시점에 기문둔갑을 활용하여 가장 성공 확률이 높은 방위와 시간을 도출합니다.' },
      job: { subtitle: '직장 및 이직운', text: '취업 시험, 면접 날짜, 이직할 회사의 방향 등을 분석하여 합격운과 승진운을 극대화하는 방법을 안내합니다.' },
      match: { subtitle: '궁합 및 인연', text: '상대방과의 만남이 길한 인연인지, 악연인지를 판단하고 관계를 개선하기 위한 최적의 방책을 제시합니다.' },
      total: { subtitle: '종합 판단', text: '현재 직면한 문제(소송, 질병, 이사 등)에 대한 구체적인 해결책과 미래의 길흉을 종합적으로 점쳐드립니다.' }
    },
    naming: {
      title: '작명 서비스',
      intro: { subtitle: '이름은 운명의 그릇입니다', text: '선천적으로 타고난 사주의 부족한 오행을 이름으로 보완하고, 발음, 수리, 자원오행을 모두 만족하는 최고의 이름(개명/신생아 작명/상호)을 지어드립니다. 좋은 이름은 인생을 더욱 평탄하게 만들어 줍니다.' }
    }
  };

  const categoryData = contentMap[category];
  
  if (!categoryData) return <Navigate to="/" />;
  
  const subContent = subTopic ? categoryData[subTopic] : categoryData.intro;

  if (!subContent) return <Navigate to={`/${category}/intro`} />;

  return (
    <div className="service-page-container">
      <div className="service-header-banner">
        <div className="hero-overlay"></div>
        <h1 className="service-main-title text-gradient">{categoryData.title}</h1>
      </div>
      
      <div className="container service-content-section">
        <div className="glass-card service-content-card">
          <h2 className="service-subtitle">{subContent.subtitle}</h2>
          <p className="service-text">{subContent.text}</p>
        </div>
      </div>

      {/* Reservation Form is attached at the bottom of the page */}
      <div className="service-reservation-wrapper">
        <ReservationForm />
      </div>
    </div>
  );
};

export default ServicePage;
