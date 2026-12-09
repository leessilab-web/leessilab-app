// 우리 회사(이씨연구실) 사업자 표시 값 — 여기 한 곳에만 둠 (2026-12-07 통신판매업 신고 완료, 대표 요청)
// 쓰는 곳: 화면 아래 사업자 정보(ui.jsx BizInfo: 첫 화면·둘러보기·셀러/바이어 화면), 수수료 청구서(FeeInvoiceDoc), 검색용 페이지 아래(tools/seo-pages.mjs)
// 근거: 사업자등록증, 통신판매업신고증(수원시 권선구청, 제2026-수원권선-1289호, 2026-12-07). 이용약관·개인정보처리방침 글(docs/legal, 홈페이지 공개본)은 글이라 따로 적혀 있음 → 바꿀 때 함께 고칠 것
export const BIZ = {
  name: "이씨연구실",
  nameEn: "LEESSI LAB",
  ceo: "이준연",
  ceoEn: "Lee Junyeon",                       // 외국어 화면용 (명함·입점제안서와 같은 표기, 2026-12-09 가상 사용자 점검 48번)
  bizNo: "776-49-01255",
  tradeNo: "10838055",                       // 무역업고유번호 (한국무역협회, 2026-12-07. 홈페이지 leessilab-home/tools/build.mjs 와 같은 값). 비우면 화면에 안 나옴
  mailOrderNo: "2026-수원권선-1289",
  mailOrderNoEn: "2026-Suwon Gwonseon-1289",  // 신고 번호의 로마자 (외국어 화면용)          // 화면에는 "통신판매업신고 제{번호}호"
  address: "경기도 수원시 권선구 칠보로129번길 7, 지하1층 (호매실동)",
  addressEn: "B1, 7 Chilbo-ro 129beon-gil, Gwonseon-gu, Suwon-si, Gyeonggi-do, Republic of Korea",   // 도로명주소 로마자 표기 (외국어 화면용, 2026-12-08 — 해외 바이어가 한글 주소를 읽지 못함)
  email: "leessilab@gmail.com",
};
// 공정거래위원회 사업자정보 확인 (통신판매사업자 조회, 사업자등록번호로 열림)
export const BIZ_FTC_URL = `https://www.ftc.go.kr/bizCommPop.do?wrkr_no=${BIZ.bizNo.replace(/\D/g, "")}`;
