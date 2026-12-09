// 전시 상세 페이지 전용 폰트 스택.
// 영문은 기존 Inter/Oswald 그대로 쓰고, 한글은 이 폰트들에 글자가 없으므로 Pretendard로 넘어간다.
// (Pretendard @font-face는 page.tsx에서 dynamic-subset CSS로 불러옴 — 필요한 글자 조각만 다운로드)
const KO = `"Pretendard Variable", Pretendard`;

export const FONT_BODY = `var(--font-inter), ${KO}, sans-serif`;
export const FONT_HEADLINE = `var(--font-oswald), ${KO}, sans-serif`;
