async function test() {
  console.log("백엔드 서버(5005포트)로 직접 가입 테스트를 전송합니다...");
  try {
    const res = await fetch('http://localhost:5005/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: "테스트",
        email: `test_${Date.now()}@test.com`,
        password: "test",
        phone: "010-0000-0000",
        sajuDate: "1990-01-01",
        sajuTime: "자시",
        calendarType: "양력"
      })
    });
    
    const text = await res.text();
    console.log("=== 서버 응답 결과 ===");
    console.log("상태 코드:", res.status);
    console.log("응답 내용:", text);
    console.log("======================");
    
    if (res.ok) {
      console.log("✅ 백엔드 서버가 완벽하게 작동 중입니다! 가입에 성공했습니다.");
    } else {
      console.log("❌ 백엔드에서 에러를 반환했습니다.");
    }
  } catch (e) {
    console.error("❌ 서버에 아예 연결할 수 없습니다. (서버가 꺼져 있거나 포트가 다릅니다)");
    console.error(e.message);
  }
}

test();
