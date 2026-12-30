import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: { absolute: "개인정보처리방침 | FOEM 포엠" },
  description: "포엠(FOEM KOREA)이 작품 문의, 아트 컨설팅, 작가 지원, 주문, 뉴스레터에서 받는 개인정보와 처리 방법을 안내합니다.",
  alternates: { canonical: "/privacy" },
};

// 초안(2026-12-30) — 회원 로그인을 배포하면 member-login 브랜치의 회원 항목(카카오·구글, 회원 탈퇴)을 다시 합칠 것
export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="FOEM Privacy" title="개인정보처리방침" effective="2026년 12월 30일">
      <p>포엠(FOEM KOREA, 이하 &ldquo;포엠&rdquo;)은 「개인정보 보호법」에 따라 이용자의 개인정보를 보호하고, 관련 고충을 신속하게 처리하기 위해 다음과 같이 개인정보처리방침을 둡니다.</p>

      <h2>1. 수집하는 개인정보와 목적</h2>
      <table>
        <thead><tr><th>구분</th><th>항목</th><th>목적</th></tr></thead>
        <tbody>
          <tr><td>작품 문의</td><td>이름, 이메일, 연락처(선택), 문의 내용</td><td>문의 답변, 구매 상담</td></tr>
          <tr><td>아트 컨설팅</td><td>이름, 이메일, 연락처, 공간·취향 정보(선택)</td><td>작품 추천과 상담</td></tr>
          <tr><td>작가 지원 (Join)</td><td>이름, 이메일, 연락처, 소개 내용</td><td>지원 검토와 회신</td></tr>
          <tr><td>주문·결제</td><td>이름, 이메일, 연락처, 배송지, 결제 승인 정보</td><td>작품 판매, 배송, 결제·환불 처리</td></tr>
          <tr><td>뉴스레터</td><td>이메일</td><td>신작·전시·아트페어 소식 발송</td></tr>
        </tbody>
      </table>
      <p>서비스 이용 과정에서 접속 기록, 쿠키, 방문 통계(Google Analytics, Vercel Analytics)가 자동으로 생성·수집될 수 있습니다. 쿠키는 브라우저 설정에서 거부할 수 있습니다.</p>

      <h2>2. 보유 및 이용 기간</h2>
      <ul>
        <li>작품 문의·아트 컨설팅·작가 지원: 처리 완료 후 3년</li>
        <li>뉴스레터: 수신 거부 시 즉시 삭제</li>
        <li>관계 법령에 따른 보관: 계약 또는 청약철회 기록 5년, 대금 결제 및 재화 공급 기록 5년, 소비자 불만 또는 분쟁 처리 기록 3년(「전자상거래 등에서의 소비자보호에 관한 법률」), 접속 기록 3개월(「통신비밀보호법」)</li>
      </ul>

      <h2>3. 제3자 제공</h2>
      <p>포엠은 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 근거가 있는 경우는 예외로 합니다.</p>

      <h2>4. 처리 위탁 및 국외 이전</h2>
      <table>
        <thead><tr><th>받는 곳</th><th>위탁 업무</th><th>국가</th></tr></thead>
        <tbody>
          <tr><td>Supabase Inc.</td><td>문의·주문·뉴스레터 데이터 보관</td><td>미국 (데이터 저장 위치는 서비스 설정 지역)</td></tr>
          <tr><td>Vercel Inc.</td><td>웹사이트 호스팅, 방문 통계</td><td>미국</td></tr>
          <tr><td>Resend (Plus Five Five, Inc.)</td><td>문의 접수·안내 메일 발송</td><td>미국</td></tr>
          <tr><td>Google LLC</td><td>방문 통계(Google Analytics)</td><td>미국</td></tr>
          <tr><td>토스페이먼츠㈜</td><td>결제 처리</td><td>대한민국</td></tr>
        </tbody>
      </table>
      <p>국외 이전은 서비스 이용 시 네트워크를 통해 이루어지며, 이전 항목은 위 1항의 항목 중 해당 업무에 필요한 정보입니다. 이용자는 국외 이전을 거부할 수 있으나, 이 경우 문의·주문 등 해당 서비스를 이용할 수 없습니다.</p>

      <h2>5. 이용자의 권리</h2>
      <p>이용자는 언제든지 자신의 개인정보 열람·정정·삭제·처리정지를 요청하고, 뉴스레터 수신 동의를 철회할 수 있습니다. 아래 연락처로 요청하시면 지체 없이 처리합니다.</p>

      <h2>6. 파기 절차와 방법</h2>
      <p>보유 기간이 지나거나 목적이 달성된 개인정보는 지체 없이 파기합니다. 전자 파일은 복구할 수 없는 방법으로 삭제합니다.</p>

      <h2>7. 안전성 확보 조치</h2>
      <p>개인정보는 접근 권한이 있는 관리자만 볼 수 있도록 제한하고, 외부에서 데이터베이스를 직접 읽을 수 없도록 접근을 통제하며, 모든 통신은 암호화(HTTPS)합니다.</p>

      <h2>8. 개인정보 보호책임자</h2>
      <ul>
        <li>책임자: 고빛나 (대표)</li>
        <li>이메일: berrynko2024@gmail.com</li>
      </ul>
      <p>개인정보 침해에 대한 상담은 개인정보침해신고센터(privacy.kisa.or.kr, 국번 없이 118), 개인정보분쟁조정위원회(kopico.go.kr, 1833-6972)에도 문의할 수 있습니다.</p>

      <h2>9. 변경</h2>
      <p>이 방침이 바뀌면 시행 7일 전부터 사이트에 알립니다.</p>
      <p className="text-xs text-[#9A9A9A] mt-12">포엠(FOEM KOREA) · 대표 고빛나 · 사업자등록번호 213-14-63869 · 통신판매업 신고번호 제2022-성남분당A-0703호</p>
    </LegalPage>
  );
}
