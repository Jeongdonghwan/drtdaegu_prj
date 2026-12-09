// 블로그 서브도메인(blog.dorothypetdaegu.co.kr, WEBBLOG=1 빌드) 전용 문구·스타일.
// 스타일은 globals.css 를 건드리지 않으려고 WEBBLOG 빌드에서만 <style> 로 싣는다 — 본 사이트 빌드 결과는 그대로.
// 홈·목록 title·description: seo-meta(지역 + 검색되는 말, 36~40자·72~80자). 네이버 월 검색수(2026-12-09): 대구강아지분양 7,000 · 대구고양이분양 3,700 ·
//   포항강아지분양 1,280 · 구미강아지분양 1,010 · 대구애견샵 860 · 대구강아지입양 660 · 대구애견분양 520 · 대구펫샵 300
export const WB_HOME = ['대구·포항·구미·경산·경주 강아지분양·고양이분양·애견샵 | 도로시펫', '대구·포항·구미·경산·경주·김천·영천·칠곡 강아지분양·고양이분양·애견샵·펫샵·강아지입양. 남구 대명동 1:1 상담·홈딜리버리, 도로시펫 대구점'];
export const WB_LIST = ['대구·수성구·달서구·포항·구미 강아지분양·고양이분양·펫샵 | 도로시펫', '대구 수성구·달서구·동구·북구·남구·포항·구미·경산 강아지분양·고양이분양·애견분양·애견샵. 방문 예약 1:1 상담, 도로시펫 대구점'];

export const WB_CSS = `
.wb-fig { margin: 8px 0 24px; max-width: 760px; }
.wb-fig img { display: block; width: 100%; height: auto; border-radius: 2px; }
.wb-table { overflow-x: auto; margin: 4px 0 24px; max-width: 760px; }
.wb-table table { width: 100%; border-collapse: collapse; font-size: .95rem; }
.wb-table th, .wb-table td { padding: 10px 14px 10px 0; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; line-height: 1.6; }
.wb-table thead th { font-size: .82rem; font-weight: 600; color: var(--muted); border-bottom: 2px solid var(--ink); }
.wb-home { margin: 32px 0 0; }
.wb-home a { display: inline-flex; align-items: center; gap: 8px; font-weight: 700; }
.post-list.wb img { aspect-ratio: 1200 / 630; }
`;
