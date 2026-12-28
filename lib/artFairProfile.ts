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
  /** 참가 기록을 확인할 수 있는 다른 공식 페이지 */
  more?: { label: Text; url: string }[];
  officialUrl?: string;
  /** 주최 측 참가 갤러리 목록의 FOEM 페이지 */
  listingUrl?: string;
  instagramUrl?: string;
  /**
   * 현장 사진. 가로 사진을 앞에, 세로 사진을 뒤에 둘 것 (첫 장은 전체폭).
   * 웹용 크기(긴 변 1600px, webp)로 줄여 넣는다. 관람객 얼굴이 또렷한 사진과 가격표가 읽히는 사진은 쓰지 않는다.
   */
  photos?: { src: string; width: number; height: number; caption: Text }[];
};

export const ART_FAIR_PROFILE: Record<string, ArtFairProfile> = {
  "positions-berlin-2026": {
    title: "POSITIONS Berlin Art Fair 2026 포지션스 베를린 — FOEM Gallery Seoul",
    description:
      "서울의 갤러리 포엠(FOEM)이 2026년 9월 10~13일 독일 포지션스 베를린 아트페어에 참가했습니다. FOEM, a contemporary art gallery from Seoul, at POSITIONS Berlin Art Fair 2026, booth A31.",
    about: [
      {
        ko: "서울의 컨템포러리 아트 갤러리 포엠(FOEM)은 2026년 9월 10일부터 13일까지 독일 베를린에서 열린 포지션스 베를린 아트페어(POSITIONS Berlin Art Fair)에 참가했습니다. 포지션스 베를린은 베를린 아트 위크의 공식 파트너 아트페어로, 템펠호프 공항 격납고(Hangar 5–6)에서 열렸습니다.",
        en: "FOEM, a contemporary art gallery from Seoul, took part in POSITIONS Berlin Art Fair 2026 in Berlin, Germany, from September 10 to 13, 2026. POSITIONS is the official partner fair of Berlin Art Week and was held in Hangars 5–6 of Tempelhof Airport.",
      },
      {
        ko: "포엠은 A31 부스에서 베티문, 박의영, 하린, 박성은, 이영재, 서병관, 임하정 등 한국 동시대 작가 7인의 사진, 회화, 유리, 조각을 선보였습니다. 포엠은 2027년 2월 아트 카를스루에(art KARLSRUHE)로 다시 독일을 찾습니다.",
        en: "At booth A31, FOEM presented photography, painting, glass and sculpture by seven Korean contemporary artists: Betty Moon, Uiyeong Park, Harin J, Sung Eun Park, Young Jae Lee, Byeong Gwan Seo and Ha Jeong Lim. FOEM returns to Germany for art KARLSRUHE in February 2027.",
      },
    ],
    local: {
      lang: "de",
      text: "Die Galerie FOEM aus Seoul war auf der POSITIONS Berlin Art Fair 2026 vertreten: 10. bis 13. September 2026, Flughafen Tempelhof, Hangar 5–6, Stand A31. Gezeigt wurden Fotografie, Malerei, Glas und Skulptur von sieben Künstlerinnen und Künstlern aus Korea.",
    },
    officialUrl: "https://positions.de",
    listingUrl: "https://positions.de/aussteller-194/gallery-543.html",
    instagramUrl: "https://www.instagram.com/p/DdRcbLgvzG4/",
    photos: [
      {
        src: "/art-fairs/positions-berlin-2026/foem-booth-a31.webp",
        width: 1600,
        height: 1200,
        caption: { ko: "포지션스 베를린 아트페어 2026, 포엠(FOEM) A31 부스", en: "FOEM booth A31 at POSITIONS Berlin Art Fair 2026" },
      },
      {
        src: "/art-fairs/positions-berlin-2026/foem-booth-tempelhof-hangar.webp",
        width: 1600,
        height: 1200,
        caption: { ko: "베를린 템펠호프 공항 격납고에 자리한 포엠 부스", en: "The FOEM booth in the hangar of Tempelhof Airport, Berlin" },
      },
      {
        src: "/art-fairs/positions-berlin-2026/foem-gallery-seoul-sign-a31.webp",
        width: 1600,
        height: 1200,
        caption: { ko: "A31 FOEM GALLERY, KR – SEOUL 부스 표지판", en: "Booth sign: A31 FOEM GALLERY, KR – SEOUL" },
      },
      {
        src: "/art-fairs/positions-berlin-2026/visitors-sung-eun-park-harin-j.webp",
        width: 1200,
        height: 1600,
        caption: { ko: "박성은, 하린의 회화 앞에서 이야기를 나누는 모습", en: "In conversation in front of paintings by Sung Eun Park and Harin J" },
      },
      {
        src: "/art-fairs/positions-berlin-2026/visitors-betty-moon-young-jae-lee.webp",
        width: 1200,
        height: 1600,
        caption: { ko: "베티문의 사진과 이영재의 유리 작품을 보는 관람객", en: "Visitors viewing photographs by Betty Moon and glass works by Young Jae Lee" },
      },
      {
        src: "/art-fairs/positions-berlin-2026/visitors-young-jae-lee-glass.webp",
        width: 654,
        height: 872,
        caption: { ko: "이영재의 유리 캐스팅 「새벽(dawn)」을 보는 관람객", en: "Visitors viewing dawn, cast glass by Young Jae Lee" },
      },
      {
        src: "/art-fairs/positions-berlin-2026/visitors-byeong-gwan-seo-sculpture.webp",
        width: 1110,
        height: 1480,
        caption: { ko: "서병관의 철 조각 「선악과」 앞에서 작품 설명을 듣는 관람객", en: "A visitor hearing about the work beside The Forbidden Fruit, iron sculptures by Byeong Gwan Seo" },
      },
    ],
    more: [
      {
        label: { ko: "베를린 아트 위크 참가 갤러리", en: "Berlin Art Week gallery list" },
        url: "https://berlinartweek.de/en/venue/positions-berlin-art-fair/",
      },
    ],
  },
  "art-karlsruhe-2027": {
    title: "art KARLSRUHE 2027 아트 카를스루에 — FOEM Gallery Seoul 포엠",
    description:
      "서울의 갤러리 포엠(FOEM)이 2027년 2월 18~21일 독일 아트 카를스루에에 참가합니다. FOEM, a contemporary art gallery from Seoul, at art karlsruhe 2027, Hall 1, A05a.",
    about: [
      {
        ko: "서울의 컨템포러리 아트 갤러리 포엠(FOEM)이 2027년 2월 18일부터 21일까지 독일에서 열리는 아트 카를스루에(art KARLSRUHE)에 참가합니다. 아트 카를스루에는 2004년에 시작해 근대미술부터 동시대 미술까지 다루는 국제 아트페어로, 메세 카를스루에(Messe Karlsruhe)에서 열립니다.",
        en: "FOEM, a contemporary art gallery from Seoul, takes part in art karlsruhe 2027 in Germany from February 18 to 21, 2027. Founded in 2004, art karlsruhe is an international fair for classical modern and contemporary art, held at Messe Karlsruhe.",
      },
      {
        ko: "포엠은 회화, 사진, 조각, 공예를 아우르며 한국 동시대 작가를 세계에 소개합니다. 2026년 9월 POSITIONS Berlin Art Fair에 이어 다시 독일을 찾습니다. 포엠의 부스는 1홀(Hall 1) A05a입니다. 참여 작가는 확정되는 대로 이 페이지에서 알려드립니다.",
        en: "FOEM presents Korean contemporary artists working in painting, photography, sculpture and craft. The gallery returns to Germany following POSITIONS Berlin Art Fair in September 2026. Find FOEM in Hall 1, booth A05a. Participating artists will be announced on this page.",
      },
    ],
    local: {
      lang: "de",
      text: "Die Galerie FOEM aus Seoul nimmt an der art karlsruhe 2027 teil: 18. bis 21. Februar 2027, Messe Karlsruhe, Halle 1, Stand A05a. FOEM vertritt zeitgenössische Kunst aus Korea – Malerei, Fotografie, Skulptur und Kunsthandwerk.",
    },
    officialUrl: "https://www.art-karlsruhe.de",
    listingUrl: "https://ausstellerverzeichnis.art-karlsruhe.de/vis/v1/de/exhprofiles/tfwuiDCHRCuGOJaumoe5MA",
    instagramUrl: "https://www.instagram.com/p/DhDBA-DSkum/",
  },
};
