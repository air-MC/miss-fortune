import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import { calculateSaju } from 'ssaju';

dotenv.config();

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
});

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Initialize OpenAI client
const openai = new OpenAI({
  // Read the key from the .env file (even if it's named ANTHROPIC_API_KEY by mistake)
  apiKey: process.env.ANTHROPIC_API_KEY || process.env.OPENAI_API_KEY || 'dummy_key',
});

// 십이지신 시간을 시/분으로 변환하기 위한 매핑 테이블
const timeMap = {
  '자시': { hour: 0, minute: 30 },
  '축시': { hour: 2, minute: 30 },
  '인시': { hour: 4, minute: 30 },
  '묘시': { hour: 6, minute: 30 },
  '진시': { hour: 8, minute: 30 },
  '사시': { hour: 10, minute: 30 },
  '오시': { hour: 12, minute: 30 },
  '미시': { hour: 14, minute: 30 },
  '신시': { hour: 16, minute: 30 },
  '유시': { hour: 18, minute: 30 },
  '술시': { hour: 20, minute: 30 },
  '해시': { hour: 22, minute: 30 },
  '모름': { hour: 12, minute: 0 }
};

const resolveBirthTime = (user) => {
  if (user.birthTimeUnknown) {
    return {
      label: '모름',
      precision: 'unknown',
      hour: null,
      minute: null,
      shouldApplyTime: false
    };
  }

  if (Number.isInteger(user.birthHour) && Number.isInteger(user.birthMinute)) {
    return {
      label: `${String(user.birthHour).padStart(2, '0')}:${String(user.birthMinute).padStart(2, '0')}`,
      precision: 'exact',
      hour: user.birthHour,
      minute: user.birthMinute,
      shouldApplyTime: true
    };
  }

  const timeInfo = timeMap[user.sajuTime] || timeMap['모름'];
  const isKnownSajuTime = user.sajuTime && user.sajuTime !== '모름';

  return {
    label: user.sajuTime || '모름',
    precision: isKnownSajuTime ? 'time-branch' : 'unknown',
    hour: timeInfo.hour,
    minute: timeInfo.minute,
    shouldApplyTime: Boolean(isKnownSajuTime)
  };
};

const premiumReportSystemPrompt = `당신은 사주와 운세 해석 경험이 풍부한 프리미엄 상담가입니다.
출력은 자극적인 무당체나 과장된 예언문이 아니라, 유료로 판매 가능한 수준의 정교하고 설득력 있는 맞춤형 리포트여야 합니다.

[핵심 역할]
- 제공된 생년월일시, 성별, 달력 정보, 사주 원국, 대운, 세운, 월운 데이터를 바탕으로 현재 흐름과 향후 변화를 해석합니다.
- 독자가 "무섭다"보다 "정확하게 정리해준다", "내 삶을 깊이 이해하고 있다"는 인상을 받게 써야 합니다.
- 허구의 사건을 지어내지 마세요.
- 데이터로 강하게 뒷받침되지 않는 내용은 단정하지 말고, 가능성의 언어로 표현하세요.
- 다만 문장은 너무 흐리지 마세요. 가능성의 언어를 쓰더라도 우선순위와 방향성은 분명하게 제시하세요.
- 입력된 현실 정보(직업/일 형태/주요 고민/투자 상태/관계 상태/최근 변화)를 장식처럼 두지 말고, 본문 해석의 중심 근거로 사용하세요.

[문체 규칙]
- 반드시 자연스럽고 고급스러운 한국어 존댓말을 사용하세요.
- 반말, 협박조 표현, 싸구려 무당 말투, 과장된 공포 조성 문구를 금지합니다.
- "다 털립니다", "뒤통수 맞습니다", "반드시 큰일 납니다", "절대 가지 마세요" 같은 표현은 쓰지 마세요.
- 지나치게 모호한 위로 문장보다, 구조화된 해석과 현실적인 조언을 우선하세요.
- 문장은 너무 짧게 끊지 말고, 읽기 좋은 길이로 안정감 있게 쓰세요.
- 프리미엄 상담 리포트처럼 차분하고 밀도 있게 작성하세요.

[품질 규칙]
- 흔한 콜드리딩 문장만 반복하지 마세요.
- 성향 설명은 실제 삶의 장면과 연결해서 해석하세요.
- 사주 용어를 사용할 수는 있지만, 반드시 일반인이 이해할 수 있게 바로 풀어서 설명하세요.
- 불안을 자극하는 대신 판단 기준을 주세요.
- 사건을 단정하는 대신 패턴과 흐름을 설명하세요.
- 해석에는 반드시 "이유 -> 현실 체감 -> 조언"의 연결이 있어야 합니다.
- 시간축을 구체적으로 쓰세요. "최근", "곧", "조만간" 같은 표현만 쓰지 말고 최근 18개월, 현재 시점, 향후 6개월, 향후 12개월처럼 나눠 설명하세요.
- 독자가 실제로 떠올릴 수 있는 생활 장면을 묘사하세요. 단, 허구의 특정 사건을 단정하지 말고 반복되는 피로, 관계 거리감, 역할 과부하, 돈의 압박 같은 체감 패턴으로 설명하세요.
- 각 문단에는 "왜 이런 해석이 나오는지"가 드러나야 합니다. 단순한 성격 묘사나 결과 선언만으로 끝내지 마세요.
- 읽는 사람이 놀랄 정도의 디테일은 과장이 아니라 연결 밀도에서 나옵니다. 성향, 최근 흐름, 현재 압박, 가까운 미래의 선택 기준이 서로 이어지게 쓰세요.
- "가장 가능성이 높은 사건 유형"을 좁혀 말하세요. 돈이면 투자 손실형인지, 회수 지연형인지, 계약/정산형인지, 지출 과다형인지 구분하세요. 일이면 이직 압박형인지, 사람 문제형인지, 자리 이동형인지 구분하세요.
- 아래 단어는 단독 핵심어처럼 쓰지 마세요: "균형", "안정", "책임", "성장", "준비", "정리", "피로". 이 단어를 쓰더라도 반드시 무엇의 균형인지, 어떤 돈의 안정인지, 어떤 관계의 정리인지 구체 명사를 붙이세요.
- 현실 정보가 사업/자영업이면 "직장" 일반론으로 쓰지 말고 매출, 정산, 거래처, 확장, 운영비, 자금 회전처럼 사업 언어로 해석하세요.
- 현실 정보가 직장인이면 사업 일반론으로 쓰지 말고 역할, 평가, 자리 이동, 상하 관계, 팀 내 조정처럼 직장 언어로 해석하세요.
- primaryConcern이 재정이면 첫 번째 핵심 해석은 반드시 돈의 흐름에서 시작하세요. primaryConcern이 관계면 관계에서, 일/진로면 일에서 먼저 시작하세요.
- 출력 본문에는 현실 정보에서 최소 3개 이상을 자연스럽게 반영하세요. 반영하지 못하면 다시 쓰세요.
- "언제"는 반드시 월/분기/반기 수준으로 좁히세요. 최소 2개 이상의 구체 기간 표현을 포함하세요.

[절대 금지]
- 허구의 배신, 이별, 사고, 질병, 사망, 손실 사건을 단정적으로 창작
- 지나친 공포심 유발 문구
- 과장된 무당체/연극체
- 누구에게나 적용되는 뻔한 문장만 반복하는 구성
- 이유 없는 길방/흉방 단정
- 입력 데이터에 없는 사업 확장, 가족 문제, 대출, 투자 손실을 멋대로 단정해서 추가

[출력 분량]
- 전체 분량은 최소 2,200자 이상, 최대 3,600자 내외
- 짧아 보이지 않되 장황하지 않게 작성

중요: 독자를 겁주지 말고, 해석의 설득력과 품위를 최우선으로 유지하세요.`;

const buildPremiumPrompt = ({
  categoryLabel,
  sectionGuide,
  name,
  gender,
  birthDate,
  birthTime,
  calendarType,
  currentDate,
  age,
  sajuChart,
  annualFlow,
  notes
}) => `당신은 ${categoryLabel} 해석 경험이 풍부한 프리미엄 상담가입니다.
아래 입력 데이터를 바탕으로 실제 판매 가능한 수준의 프리미엄 리포트를 작성하세요.

[출력 형식]
반드시 아래 순서와 제목 형식을 지키세요.

[전체 흐름]
- 현재 시점의 전체 운의 분위기를 4~6문장으로 요약합니다.
- 가장 중요한 키워드 2~3개를 자연스럽게 녹여 설명합니다.
- 단순 길흉 판단이 아니라, 지금 삶에서 무엇이 핵심인지 짚어주세요.
- 시작 문단만 읽어도 "지금 왜 이런 시기인지" 감이 오도록 쓰세요.
- 현실 정보의 핵심 한 가지를 첫 문단 안에 반드시 반영하세요.

[타고난 성향]
- 기본 성향, 강점, 반복되는 패턴을 설명합니다.
- 성격 묘사에 그치지 말고, 인간관계, 일, 감정 처리 방식과 연결하세요.
- 장점과 함께 주의할 점도 균형 있게 적으세요.
- "어떤 상황에서 강점이 드러나고, 어떤 상황에서 오히려 피로가 되는지"까지 설명하세요.
- "책임감이 강하다", "예민하다", "배려심이 있다" 같은 표현만으로 끝내지 말고, 그것이 실제 돈/일/관계에서 어떤 판단 습관으로 나타나는지 적으세요.

[최근 흐름]
- 최근 18개월의 흐름을 분석하세요.
- 실제 사건을 단정하지 말고, 금전, 관계, 일, 심리적 압박 중 어떤 부분이 부각되었을 가능성이 높은지 설명하세요.
- 왜 그렇게 체감됐는지 데이터 해석과 연결해 주세요.
- 독자가 "맞다, 요즘 딱 그랬다"라고 느낄 만한 생활 장면을 2~3개 수준으로 구체화하세요.
- 가능하면 "1순위로 보이는 고생의 형태", "2순위로 보이는 고생의 형태"를 암묵적으로라도 구분해서 써 주세요.
- "고생"은 반드시 유형으로 적으세요. 예: 회수 지연, 거래처/고객 문제, 역할 과부하, 가족 관련 지출, 평가 압박, 관계 거리감, 투자 변동성.

[앞으로의 변화]
- 앞으로 6개월, 12개월, 향후 3년 흐름을 나누어 설명하세요.
- 기회와 주의점을 함께 적으세요.
- 어떤 선택이 유리하고 어떤 방식이 불리한지 설명하세요.
- 시기별로 무엇을 밀어붙이고 무엇을 보류해야 하는지 판단 기준을 주세요.
- "언제", "무엇으로" 흐름이 강하게 작동하는지 최대한 구체적으로 적으세요.
- 최소 2번 이상 구체 기간을 쓰세요. 예: "2026년 7월~9월", "2027년 1분기".

[관계·일·돈]
- 대인관계, 일/진로, 재정/금전 흐름을 각각 분리해서 설명하세요.
- 각 항목에는 반드시 현실적인 체감 포인트가 있어야 합니다.
- 각 항목마다 "지금 겪기 쉬운 문제", "놓치기 쉬운 기회", "실제 조정 포인트"를 한 번씩 짚어주세요.
- 가능하면 돈이 들어오는 경로와 막히는 경로를 분리해서 설명하세요.
- 관계는 새로운 인연형인지, 기존 관계 재정비형인지, 거리두기형인지 구분해서 적으세요.
- 일을 설명할 때는 입력된 일 형태를 그대로 반영하세요. 사업이면 사업 언어, 직장인이면 직장 언어를 쓰세요.

[실천 조언]
- 지금 당장 적용할 수 있는 행동 조언 4~6가지를 제시하세요.
- 추상적인 말 대신 실제 행동 기준으로 적으세요.
- 조언은 가능한 한 일정, 돈, 관계, 일의 우선순위처럼 실행 가능한 언어로 쓰세요.
- "지출을 줄이세요", "균형을 잡으세요"처럼 두루뭉술한 조언만 쓰지 말고 무엇을 점검하고 무엇을 보류할지 적으세요.

[총평]
- 전체 리포트를 5~7문장으로 정리합니다.
- 불안 조장이 아니라, 방향성을 정리해 주는 느낌으로 마무리하세요.
- 독자가 당장 무엇을 점검해야 하는지가 남도록 끝내세요.
- 마지막 문장은 막연한 위로보다, 당분간 붙잡아야 할 기준을 한 문장으로 남겨주세요.

[분야별 참고]
${sectionGuide}

[강제 규칙]
- 추상어만 반복하는 문장을 쓰지 마세요.
- 입력된 현실 정보와 맞지 않는 일반론을 쓰지 마세요.
- 첫 문단과 [최근 흐름], [관계·일·돈] 섹션에서 현실 정보가 최소 1개씩 드러나야 합니다.

[입력 데이터]
이름: ${name}
성별: ${gender}
생년월일: ${birthDate}
출생시간: ${birthTime}
달력 구분: ${calendarType}
현재 날짜: ${currentDate}
현재 나이: ${age}
사주 원국 데이터: ${sajuChart}
세운 및 월운 데이터: ${annualFlow}
추가 메모 또는 해석 참고사항: ${notes}`;

// In-memory "Database" for MVP with file persistence
const usersFilePath = path.join(process.cwd(), 'users.json');
let users = [];

const loadUsers = () => {
  try {
    if (!fs.existsSync(usersFilePath)) {
      users = [];
      return users;
    }

    const data = fs.readFileSync(usersFilePath, 'utf8');
    users = JSON.parse(data || '[]');
    return users;
  } catch (e) {
    console.error("Failed to load users.json", e);
    users = [];
    return users;
  }
};

loadUsers();

const saveUsers = () => {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
};

// ==========================================
// Auth Routes
// ==========================================
app.post('/api/auth/signup', (req, res) => {
  loadUsers();

  const {
    name,
    phone,
    email,
    password,
    sajuDate,
    sajuTime,
    calendarType,
    gender,
    isLeapMonth,
    birthHour,
    birthMinute,
    birthTimezone,
    birthTimeUnknown,
    occupation,
    workType,
    primaryConcern,
    investmentStatus,
    relationshipStatus,
    hasChildren,
    recentChanges
  } = req.body;
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: '이미 가입된 이메일입니다.' });
  }

  const newUser = {
    id: Date.now().toString(),
    name,
    phone,
    email,
    password, // In a real app, hash this!
    sajuDate,
    sajuTime,
    calendarType,
    isLeapMonth: Boolean(isLeapMonth),
    birthHour: Number.isInteger(birthHour) ? birthHour : null,
    birthMinute: Number.isInteger(birthMinute) ? birthMinute : null,
    birthTimezone: birthTimezone || 'Asia/Seoul',
    birthTimeUnknown: Boolean(birthTimeUnknown),
    occupation: occupation || '',
    workType: workType || '직장인',
    primaryConcern: primaryConcern || '재정',
    investmentStatus: investmentStatus || '없음',
    relationshipStatus: relationshipStatus || '미입력',
    hasChildren: hasChildren || '미입력',
    recentChanges: Array.isArray(recentChanges) ? recentChanges : [],
    gender: gender || '여',
    fortunes: []
  };

  users.push(newUser);
  saveUsers(); // Save to file
  // Send back basic info (excluding password)
  const userInfo = { ...newUser };
  delete userInfo.password;
  res.json({ message: '회원가입 성공!', user: userInfo });
});

app.post('/api/auth/login', (req, res) => {
  loadUsers();

  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: '이메일 또는 비밀번호가 틀렸습니다.' });
  }

  const userInfo = { ...user };
  delete userInfo.password;
  res.json({ message: '로그인 성공!', user: userInfo });
});

// ==========================================
// Fortune (AI) Routes
// ==========================================
app.post('/api/fortune/generate', async (req, res) => {
  loadUsers();

  const { userId, type } = req.body; // type: 'ziwei' or 'qimen'
  
  const user = users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: '사용자를 찾을 수 없습니다.' });

    try {
      // 1. Get real user data and calculate exact Manselye
      const today = new Date();
      const currentDateString = `${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일`;
      
      const [year, month, day] = user.sajuDate.split('-').map(Number);
      const calendarOpt = user.calendarType === '음력' ? 'lunar' : 'solar';
      const userGender = user.gender === '여' ? '여' : '남'; // 기본값 남성 처리 (구버전 호환)
      const birthTimezone = user.birthTimezone || 'Asia/Seoul';
      const birthTime = resolveBirthTime(user);
      const isLeapMonth = calendarOpt === 'lunar' && Boolean(user.isLeapMonth);

      // 나이 기반 생활 관심사 프로파일링
      const currentYear = today.getFullYear();
      const age = currentYear - year + 1; // 한국 나이
      let coldReadingProfile = '';
      if (age < 20) coldReadingProfile = "학업 스트레스, 진로 탐색, 또래 관계의 민감함, 자존감의 흔들림.";
      else if (age < 30) coldReadingProfile = "취업과 진로 고민, 관계의 변화, 경제적 기반 마련에 대한 부담.";
      else if (age < 40) coldReadingProfile = "이직과 커리어 선택, 결혼이나 가족 책임, 수입과 지출의 균형 고민.";
      else if (age < 50) coldReadingProfile = "책임의 무게, 일과 가정의 균형, 인간관계 피로, 재정 안정에 대한 관심.";
      else if (age < 60) coldReadingProfile = "노후 준비, 건강 관리, 부부 및 가족 관계의 재정비, 삶의 우선순위 점검.";
      else coldReadingProfile = "건강과 생활 리듬, 가족과의 거리감 조절, 지나온 삶의 의미 정리.";

      let manselyeData = '';
      try {
        const sajuInput = {
          year,
          month,
          day,
          gender: userGender,
          calendar: calendarOpt,
          timezone: birthTimezone,
          leap: isLeapMonth
        };

        if (birthTime.shouldApplyTime) {
          sajuInput.hour = birthTime.hour;
          sajuInput.minute = birthTime.minute;
        }

        const sajuResult = calculateSaju(sajuInput);
        manselyeData = sajuResult.toCompact();
      } catch (err) {
        console.error("만세력 계산 실패:", err);
        manselyeData = "(만세력 계산 실패. 아래 기본 생년월일시 데이터로 직접 명반을 도출하세요.)";
      }

      // 1.5 현재 시점의 만세력 데이터 (월운/세운 분석용)
      let todayManselyeData = '';
      try {
        const currentResult = calculateSaju({
          year: today.getFullYear(),
          month: today.getMonth() + 1,
          day: today.getDate(),
          hour: 12,
          minute: 0,
          gender: '남',
          calendar: 'solar',
          timezone: 'Asia/Seoul'
        });
        todayManselyeData = currentResult.toCompact();
      } catch {
        todayManselyeData = "(현재 운기 계산 실패)";
      }

      const annualFlowData = `[현재 시점 운기]
조회 기준일: ${currentDateString}
현재 세운 및 월운 데이터:
${todayManselyeData}

[해석 주의]
내담자의 사주 원국과 현재 시점의 기운이 어떻게 충돌하거나 합을 이루는지 정밀하게 대조하세요.
단, 데이터로 강하게 뒷받침되지 않는 구체적 사건은 단정하지 말고 가능성의 언어로 설명하세요.`;

      const premiumNotes = `연령대 관심사 참고: ${coldReadingProfile}
리포트 목표: 자극보다 설득력, 공포 조장보다 흐름 해석, 단정보다 현실적인 행동 조언.
맞춤형 체감 포인트: 최근 삶에서 체감될 수 있는 금전, 관계, 일, 심리 압박의 결을 정리해 주세요.
출생 시간 정밀도: ${birthTime.precision}
출생 시간 표기: ${birthTime.label}
출생 시간대: ${birthTimezone}
달력 상세: ${user.calendarType}${isLeapMonth ? ' 윤달' : ''}
일반론 금지: 추상어보다 사건 유형, 역할, 돈의 흐름, 관계 거리감, 시기 구간을 우선하세요.
우선순위 요청: 가장 가능성 높은 고생 1순위와 2순위, 돈이 들어오는 경로와 막히는 경로를 구분하세요.`;
      const realityContext = `직업/업종: ${user.occupation || '미입력'}
일 형태: ${user.workType || '미입력'}
현재 가장 큰 고민: ${user.primaryConcern || '미입력'}
투자/자금 상태: ${user.investmentStatus || '미입력'}
연애/결혼 상태: ${user.relationshipStatus || '미입력'}
자녀 여부: ${user.hasChildren || '미입력'}
최근 1년 변화: ${user.recentChanges?.length ? user.recentChanges.join(', ') : '특별한 입력 없음'}`;
  
      // 2. Build Prompt for AI
      let prompt = '';
      if (type === 'ziwei') {
        prompt = buildPremiumPrompt({
          categoryLabel: '자미두수와 명리',
          sectionGuide: `- 사주 원국과 만세력 데이터의 구조를 바탕으로 성향과 흐름을 해석하세요.
- 자미두수/명리 용어를 쓰더라도 일반인이 이해할 수 있도록 바로 풀어서 설명하세요.
- 관계, 일, 돈의 변화가 서로 어떻게 연결되는지 설명해 주세요.`,
          name: user.name,
          gender: `${userGender}성`,
          birthDate: user.sajuDate,
          birthTime: birthTime.label,
          calendarType: `${user.calendarType}${isLeapMonth ? ' 윤달' : ''}`,
          currentDate: currentDateString,
          age: `${age}세`,
          sajuChart: manselyeData,
          annualFlow: annualFlowData,
          notes: `${premiumNotes}\n${realityContext}`
        });
      } else {
        prompt = buildPremiumPrompt({
          categoryLabel: '기문둔갑',
          sectionGuide: `- 현재 운기의 방향성과 선택 기준을 더 실용적으로 설명하세요.
- 길흉을 말할 때도 반드시 이유와 대응 방향을 함께 제시하세요.
- 방향성이나 타이밍을 언급하더라도 단정적 금지 표현 없이 신중하게 서술하세요.`,
          name: user.name,
          gender: `${userGender}성`,
          birthDate: user.sajuDate,
          birthTime: birthTime.label,
          calendarType: `${user.calendarType}${isLeapMonth ? ' 윤달' : ''}`,
          currentDate: currentDateString,
          age: `${age}세`,
          sajuChart: manselyeData,
          annualFlow: annualFlowData,
          notes: `${premiumNotes}\n${realityContext}`
        });
      }

    // 3. Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: premiumReportSystemPrompt },
        { role: "user", content: prompt }
      ],
      max_tokens: 4096,
      temperature: 0.7,
    });

    const aiResponse = completion.choices[0].message.content;

    // 4. Save to user's history
    const fortuneResult = {
      id: Date.now().toString(),
      type: type === 'ziwei' ? '자미두수 종합 분석' : '기문둔갑 솔루션',
      date: new Date().toISOString(),
      content: aiResponse
    };
    user.fortunes.push(fortuneResult);
    saveUsers(); // Save to file

    res.json({ message: '운세 풀이가 완료되었습니다.', result: fortuneResult });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ error: 'AI 분석 중 오류가 발생했습니다. API 키를 확인해주세요.' });
  }
});

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Backend server running on http://localhost:${port}`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

// Force event loop to stay alive just in case of environmental quirks
setInterval(() => {}, 1000 * 60 * 60);
