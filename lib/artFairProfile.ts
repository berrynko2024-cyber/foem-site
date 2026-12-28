/**
 * 아트페어별 검색 제목·설명과 소개문 (slug가 키). 없으면 상세 페이지가 자동 문구를 쓴다.
 * 이미 공개된 사실만 적을 것 — 참여작가·부스 번호는 확정 뒤 DB(artists, booth_number)에 넣으면 페이지에 자동 표시된다.
 * 참가를 취소하게 되면 여기와 lib/faq.ts, DB 항목을 함께 내릴 것.
 */
type Text = { ko: string; en: string };
export type ArtFairProfile = {
  title: string;
  description: string;
  about: Text[];
  /** 현지 언어 소개 (KR/EN 버튼과 상관없이 표시) */
  local?: { lang: string; text: string };
  officialUrl?: string;
};

export const ART_FAIR_PROFILE: Record<string, ArtFairProfile> = {
  "art-karlsruhe-2027": {
    title: "art KARLSRUHE 2027 아트 카를스루에 — FOEM Gallery Seoul 포엠",
    description:
      "서울의 갤러리 포엠(FOEM)이 2027년 2월 18~21일 독일 아트 카를스루에에 참가합니다. FOEM, a contemporary art gallery from Seoul, at art karlsruhe 2027, Messe Karlsruhe.",
    about: [
      {
        ko: "서울의 컨템포러리 아트 갤러리 포엠(FOEM)이 2027년 2월 18일부터 21일까지 독일에서 열리는 아트 카를스루에(art KARLSRUHE)에 참가합니다. 아트 카를스루에는 2004년에 시작해 근대미술부터 동시대 미술까지 다루는 국제 아트페어로, 메세 카를스루에(Messe Karlsruhe)에서 열립니다.",
        en: "FOEM, a contemporary art gallery from Seoul, takes part in art karlsruhe 2027 in Germany from February 18 to 21, 2027. Founded in 2004, art karlsruhe is an international fair for classical modern and contemporary art, held at Messe Karlsruhe.",
      },
      {
        ko: "포엠은 회화, 사진, 조각, 공예를 아우르며 한국 동시대 작가를 세계에 소개합니다. 독일에서는 2026년 9월 POSITIONS Berlin Art Fair에 이어 두 번째 아트페어입니다. 참여 작가와 부스 번호는 확정되는 대로 이 페이지에서 알려드립니다.",
        en: "FOEM presents Korean contemporary artists working in painting, photography, sculpture and craft. This is the gallery’s second art fair in Germany, following POSITIONS Berlin Art Fair in September 2026. Participating artists and the booth number will be announced on this page.",
      },
    ],
    local: {
      lang: "de",
      text: "Die Galerie FOEM aus Seoul nimmt an der art karlsruhe 2027 teil: 18. bis 21. Februar 2027, Messe Karlsruhe. FOEM vertritt zeitgenössische Kunst aus Korea – Malerei, Fotografie, Skulptur und Kunsthandwerk.",
    },
    officialUrl: "https://www.art-karlsruhe.de",
  },
};
