/**
 * Insights(정보 글) 원고. 새 글은 배열 맨 앞에 추가하면 목록·사이트맵·llms.txt·작가 페이지 링크에 자동으로 들어간다.
 * 글 구조: 첫 문단에서 질문에 바로 답하기 → 정보 → 마지막에 "이렇게 작업하는 작가가 있습니다"로 연결.
 * - 네이버 블로그 글과 같은 문장을 쓰지 말 것 (중복 글로 처리될 수 있음)
 * - 가격은 적지 않는다. 사실은 근거가 있는 것만 적고 sources에 출처를 남긴다
 * - AI 말투 금지: 긴 줄표(—), "A가 아니라 B" 같은 대구, 과장된 비유. 평범한 문장으로 쓴다
 * - 사진은 긴 변 1600px 이하 webp로 줄여 public/insights/{slug}/ 에 넣는다 (Vercel 이미지 변환을 거치지 않음)
 */
type Text = { ko: string; en: string };
export type InsightImage = { src: string; width: number; height: number; alt: Text; caption: Text; href?: string };
export type InsightBlock =
  | { type: "p"; text: Text }
  | { type: "h2"; text: Text }
  | { type: "image"; image: InsightImage }
  /** 사진 두세 장 나란히 (휴대폰에서는 위아래) */
  | { type: "images"; images: [InsightImage, InsightImage] | [InsightImage, InsightImage, InsightImage] }
  | { type: "table"; head: Text[]; rows: Text[][] }
  | { type: "list"; items: Text[] }
  /** 외부 사이트로 가는 작은 로고 버튼 (가운데, 새 창) */
  | { type: "link"; href: string; label: Text; image: { src: string; width: number; height: number; alt: string } };

export type Insight = {
  slug: string;
  /** 검색 결과 제목 */
  seoTitle: string;
  description: string;
  title: Text;
  /** 상세 페이지 큰 제목만 따로 쓸 때 (\n = 줄바꿈). 없으면 title */
  heading?: Text;
  /** 첫 문단: 질문에 대한 답 */
  lead: Text;
  /** 목록 사진 아래 작은 분류 글자 */
  category: Text;
  date: string;
  updated?: string;
  /** 행사를 다루는 글이면 검색용 행사 정보 (JSON-LD Event) */
  event?: { name: string; alternateName?: string; startDate: string; endDate: string; place: string; city: string; country: string; url?: string };
  cover: InsightImage;
  shareImage: string;
  body: InsightBlock[];
  /** 정보 뒤에 이어지는 작가 소개 */
  artistsTitle: Text;
  artists: { slug: string; name: Text; text: Text; works: { href: string; label: Text }[] }[];
  sources: { label: string; url: string }[];
};

/** 사진 폴더는 예전 주소 이름 그대로 둠 (블로잉 사진도 여기 있음, 블로잉 글 쓸 때 사용) */
const GLASS = "/insights/glass-casting-blowing-fusing";
const STEEL = "/insights/steel-sculpture-forging-welding";
const POSITIONS = "/insights/positions-berlin-art-fair-2026";

export const INSIGHTS: Insight[] = [
  {
    slug: "positions-berlin-art-fair-2026",
    seoTitle: "베를린 포지션스 아트페어 2026 | 포지션스 베를린 관람 정보와 포엠 부스 | FOEM 포엠",
    description:
      "베를린 포지션스 아트페어 2026(포지션스 베를린, POSITIONS Berlin Art Fair)은 9월 10~13일 베를린 아트 위크 기간에 템펠호프 공항 격납고에서 열렸습니다. 20개국 96개 갤러리, 2만 8천 명 이상이 찾은 아트페어의 성격과 관람 정보, 서울 갤러리 포엠(FOEM)의 A31 부스와 한국 작가 베티문·이영재·서병관을 사진과 함께 소개합니다.",
    title: {
      ko: "베를린 포지션스 아트페어 2026, 어떤 아트페어일까",
      en: "POSITIONS Berlin Art Fair 2026: What Kind of Fair Is It?",
    },
    heading: {
      ko: "베를린 포지션스 아트페어 2026\n어떤 아트페어일까?",
      en: "POSITIONS Berlin Art Fair 2026\nWhat Kind of Fair Is It?",
    },
    lead: {
      ko: "포지션스 베를린 아트페어(POSITIONS Berlin Art Fair)는 매년 9월 베를린 아트 위크 기간에 옛 템펠호프 공항 격납고에서 열리는 국제 아트페어입니다. 2026년에는 9월 10일부터 13일까지 20개국 96개 갤러리가 참가했고 2만 8천 명이 넘는 관람객이 찾았습니다. 서울의 갤러리 포엠(FOEM)은 A31 부스에서 한국 작가들의 사진, 회화, 유리, 조각을 선보였습니다.",
      en: "POSITIONS Berlin Art Fair takes place every September during Berlin Art Week, in the hangars of the former Tempelhof Airport. In 2026 it ran from September 10 to 13 with 96 galleries from 20 countries and more than 28,000 visitors. FOEM, a gallery from Seoul, showed photography, painting, glass and sculpture by Korean artists at booth A31.",
    },
    category: { ko: "아트페어", en: "Art Fair" },
    event: {
      name: "POSITIONS Berlin Art Fair 2026",
      alternateName: "베를린 포지션스 아트페어 2026",
      startDate: "2026-09-10",
      endDate: "2026-09-13",
      place: "Flughafen Tempelhof, Hangar 5–6",
      city: "Berlin",
      country: "DE",
      url: "https://positions.de",
    },
    date: "2027-01-01",
    cover: {
      src: `${POSITIONS}/foem-booth-a31-positions-berlin-2026.webp`,
      width: 1600,
      height: 1200,
      alt: { ko: "포지션스 베를린 아트페어 2026 포엠(FOEM) A31 부스 전경", en: "FOEM booth A31 at POSITIONS Berlin 2026" },
      caption: { ko: "포지션스 베를린 아트페어 2026, 포엠(FOEM) A31 부스", en: "FOEM booth A31, POSITIONS Berlin 2026" },
      href: "/art-fair/positions-berlin-2026",
    },
    shareImage: `${POSITIONS}/share.jpg`,
    body: [
      { type: "h2", text: { ko: "포지션스 베를린 아트페어는 어떤 페어인가", en: "What kind of fair is POSITIONS Berlin?" } },
      {
        type: "p",
        text: {
          ko: "포지션스 베를린 아트페어는 갤러리를 운영하던 크리스티안 야르무셰크(Kristian Jarmuschek)와 하인리히 카르스텐스(Heinrich Carstens)가 이끄는 국제 아트페어입니다. 2014년부터 베를린 아트 위크의 공식 파트너이고, 지금은 베를린 아트 위크 기간에 열리는 유일한 아트페어입니다.",
          en: "POSITIONS Berlin Art Fair is an international fair led by two former gallerists, Kristian Jarmuschek and Heinrich Carstens. It has been the official partner of Berlin Art Week since 2014 and is now the only art fair held during Berlin Art Week.",
        },
      },
      {
        type: "p",
        text: {
          ko: "페어는 정해진 분류에 얽매이지 않고 새로운 작가와 작업을 발견하는 자리를 내세웁니다. 세계 여러 나라에서 동시대 미술과 근대 미술을 다루는 갤러리가 참가하고, 미술대학을 갓 졸업한 작가들을 소개하는 아카데미 포지션스(Academy POSITIONS)도 함께 열립니다. 2026년 아카데미 포지션스에는 14개 미술대학 졸업생 29명이 참가했습니다.",
          en: "The fair presents itself as a place to discover new artists and work, free of fixed categories. Galleries of contemporary and modern art come from many countries, and Academy POSITIONS introduces recent art school graduates. In 2026 it showed 29 graduates from 14 art academies.",
        },
      },
      { type: "h2", text: { ko: "숫자로 보는 포지션스 베를린 2026", en: "POSITIONS Berlin 2026 in numbers" } },
      {
        type: "table",
        head: [
          { ko: "항목", en: "Item" },
          { ko: "내용", en: "Details" },
        ],
        rows: [
          [{ ko: "기간", en: "Dates" }, { ko: "2026년 9월 10일~13일", en: "September 10–13, 2026" }],
          [{ ko: "장소", en: "Venue" }, { ko: "베를린 템펠호프 공항 5·6번 격납고", en: "Tempelhof Airport, Hangars 5–6, Berlin" }],
          [{ ko: "회차", en: "Edition" }, { ko: "13회", en: "13th" }],
          [{ ko: "참가 갤러리", en: "Galleries" }, { ko: "20개국 96개", en: "96 from 20 countries" }],
          [{ ko: "참가 작가", en: "Artists" }, { ko: "약 50개국 300명 이상", en: "300+ from about 50 countries" }],
          [{ ko: "관람객", en: "Visitors" }, { ko: "2만 8천 명 이상", en: "More than 28,000" }],
          [{ ko: "특별 조명", en: "Special focus" }, { ko: "튀르키예 미술", en: "Art from Türkiye" }],
          [{ ko: "다음 행사", en: "Next edition" }, { ko: "2027년 9월 9일~12일, 템펠호프 공항", en: "September 9–12, 2027, Tempelhof Airport" }],
        ],
      },
      {
        type: "p",
        text: {
          ko: "주최 측은 2026년을 관람객이 가장 많았던 해 가운데 하나로 꼽았습니다. 여러 갤러리가 작품 판매 소식을 전했고, 공공 미술관과 기관도 작품을 사들였습니다. 베를린 아트 위크 전체에는 20만 명이 넘는 관람객이 찾는데, 이 기간에 작품을 직접 보고 살 수 있는 아트페어는 포지션스 베를린 하나뿐입니다.",
          en: "The organizers called 2026 one of the fair's best-attended editions. Several galleries reported sales, and public collections and institutions bought work. Berlin Art Week as a whole draws more than 200,000 visitors, and POSITIONS Berlin is the only fair during the week where work can be seen and bought.",
        },
      },
      { type: "h2", text: { ko: "템펠호프 공항 격납고에서 열린다", en: "Held in the hangars of a former airport" } },
      {
        type: "p",
        text: {
          ko: "행사장은 2008년 문을 닫은 템펠호프 공항의 5번과 6번 격납고입니다. 비행기가 드나들던 높은 천장 아래에 부스가 줄지어 서고, 격납고 밖으로는 공원이 된 옛 활주로가 넓게 펼쳐집니다.",
          en: "The fair is held in Hangars 5 and 6 of Tempelhof Airport, which closed in 2008. Booths stand in rows under the high roof built for aircraft, and outside the hangars the old runways have become a wide open park.",
        },
      },
      {
        type: "images",
        images: [
          {
            src: `${POSITIONS}/tempelhof-airport-hangar.webp`,
            width: 1200,
            height: 1600,
            alt: { ko: "초록색 철문이 이어진 템펠호프 공항 격납고 외벽", en: "The green steel doors of the Tempelhof Airport hangars" },
            caption: { ko: "템펠호프 공항 격납고 바깥", en: "Outside the Tempelhof Airport hangars" },
          },
          {
            src: `${POSITIONS}/positions-berlin-2026-entrance-wall.webp`,
            width: 1200,
            height: 1600,
            alt: { ko: "POSITIONS Berlin Art Fair 10-13 Sep 2026 Flughafen Tempelhof Hangar 5-6 안내 벽", en: "The POSITIONS Berlin Art Fair 2026 wall: 10-13 Sep 2026, Flughafen Tempelhof Hangar 5-6" },
            caption: { ko: "격납고 안 포지션스 베를린 아트페어 2026 안내 벽", en: "The POSITIONS Berlin 2026 wall inside the hangar" },
          },
        ],
      },
      { type: "h2", text: { ko: "포지션스 베를린 관람 전에 알아두면 좋은 것", en: "Before you go" } },
      {
        type: "list",
        items: [
          { ko: "베를린 아트 위크와 같은 주에 열립니다. 아트페어와 함께 시내 미술관과 갤러리 전시를 묶어 일정을 짜기 좋습니다.", en: "It runs in the same week as Berlin Art Week, so you can plan the fair together with museum and gallery shows across the city." },
          { ko: "부스마다 번호가 있습니다. 보고 싶은 갤러리가 있다면 공식 사이트의 참가 갤러리 목록에서 부스 번호를 먼저 찾아 두세요.", en: "Every booth has a number. If there is a gallery you want to see, look up its booth number in the exhibitor list on the official site first." },
          { ko: "작품 옆 벽의 작은 라벨에 작가, 제목, 재료, 크기, 제작 연도가 적혀 있습니다. 궁금한 작품은 부스에 있는 갤러리 사람에게 물어보면 됩니다.", en: "The small label beside each work gives the artist, title, medium, size and year. For anything more, ask the gallery staff in the booth." },
          { ko: "다음 포지션스 베를린 아트페어는 2027년 9월 9일부터 12일까지 같은 템펠호프 공항에서 열립니다.", en: "The next POSITIONS Berlin runs from September 9 to 12, 2027, again at Tempelhof Airport." },
        ],
      },
      { type: "h2", text: { ko: "포지션스 베를린 2026, 포엠(FOEM)의 A31 부스", en: "FOEM at booth A31" } },
      {
        type: "p",
        text: {
          ko: "포엠은 포지션스 베를린 아트페어 2026의 A31 부스에서 한국 작가 7명의 작품을 선보였습니다. 빈 벽만 서 있던 부스에 설치를 마치자, 가운데에는 서병관의 철 조각이 놓이고 벽에는 베티문의 사진과 여러 작가의 회화가 걸리고, 받침대 위에는 이영재의 유리 작품이 자리를 잡았습니다.",
          en: "At booth A31, FOEM showed works by seven Korean artists. The booth began as bare walls. Once installed, Byeong Gwan Seo's steel sculpture stood at the center, photographs by Betty Moon and paintings hung on the walls, and Young Jae Lee's glass sat on plinths.",
        },
      },
      {
        type: "images",
        images: [
          {
            src: `${POSITIONS}/foem-booth-before-installation.webp`,
            width: 1600,
            height: 1200,
            alt: { ko: "설치 전 빈 벽만 서 있는 A31 부스", en: "Booth A31 with bare walls before installation" },
            caption: { ko: "설치 전", en: "Before installation" },
          },
          {
            src: `${POSITIONS}/foem-booth-after-installation.webp`,
            width: 1600,
            height: 1200,
            alt: { ko: "설치를 마친 A31 부스, 가운데 탁자 위 철 조각", en: "Booth A31 after installation, with a steel sculpture on the central table" },
            caption: { ko: "설치를 마친 부스", en: "After installation" },
          },
        ],
      },
      {
        type: "images",
        images: [
          {
            src: `${POSITIONS}/foem-booth-a31-wall-photographs-paintings.webp`,
            width: 1200,
            height: 1600,
            alt: { ko: "포지션스 베를린 아트페어 2026 포엠 A31 부스, 사진과 회화가 걸린 벽", en: "FOEM booth A31 at POSITIONS Berlin 2026, a wall of photographs and paintings" },
            caption: { ko: "A31 부스, 사진과 회화가 걸린 벽", en: "Booth A31, a wall of photographs and paintings" },
          },
          {
            src: `${POSITIONS}/foem-booth-a31-entrance-view.webp`,
            width: 1200,
            height: 1600,
            alt: { ko: "격납고 통로에서 본 포엠 A31 부스와 부스 표지판", en: "FOEM booth A31 and its sign seen from the hangar aisle" },
            caption: { ko: "통로에서 본 A31 부스", en: "Booth A31 from the aisle" },
          },
        ],
      },
      {
        type: "p",
        text: {
          ko: "나흘 동안 많은 관람객이 포엠 부스를 찾아 한국 작가들의 작품을 만났습니다.",
          en: "Over the four days, many visitors came to the FOEM booth to see work by Korean artists.",
        },
      },
      {
        type: "images",
        images: [
          {
            src: `${POSITIONS}/visitors-at-foem-booth-a31-paintings.webp`,
            width: 1200,
            height: 1600,
            alt: { ko: "포지션스 베를린 2026 포엠 A31 부스에서 회화를 보는 관람객들", en: "Visitors looking at paintings at FOEM booth A31, POSITIONS Berlin 2026" },
            caption: { ko: "회화 앞의 관람객들", en: "Visitors in front of the paintings" },
          },
          {
            src: `${POSITIONS}/visitors-at-foem-booth-a31-photographs.webp`,
            width: 1200,
            height: 1600,
            alt: { ko: "포엠 A31 부스에서 베티문의 사진 작품을 함께 보는 관람객들", en: "Visitors looking together at a photograph by Betty Moon at booth A31" },
            caption: { ko: "사진 작품 앞에 모인 관람객들", en: "Visitors gathered around a photograph" },
          },
          {
            src: `${POSITIONS}/visitors-in-conversation-at-foem-booth.webp`,
            width: 1200,
            height: 1600,
            alt: { ko: "포엠 A31 부스에서 작품 이야기를 나누는 관람객과 포엠", en: "Visitors in conversation with FOEM at booth A31" },
            caption: { ko: "작품 이야기를 나누는 관람객", en: "Talking about the work" },
          },
        ],
      },
      {
        type: "link",
        href: "https://positions.de",
        label: { ko: "포지션스 베를린 공식 사이트", en: "POSITIONS Berlin official website" },
        image: {
          src: `${POSITIONS}/positions-berlin-2026-logo-button.webp`,
          width: 560,
          height: 350,
          alt: "POSITIONS Berlin Art Fair 10-13 Sep 2026, Flughafen Tempelhof Hangar 5-6",
        },
      },
      { type: "h2", text: { ko: "다음은 아트 카를스루에", en: "Next: art KARLSRUHE" } },
      {
        type: "p",
        text: {
          ko: "포엠은 2027년 2월 18일부터 21일까지 독일 카를스루에에서 열리는 아트 카를스루에(art KARLSRUHE)에 참가합니다. 참여 작가와 부스 소식은 아트페어 페이지에 이어서 올립니다.",
          en: "FOEM takes part in art KARLSRUHE in Karlsruhe, Germany, from February 18 to 21, 2027. Artists and booth details will follow on the art fair page.",
        },
      },
    ],
    artistsTitle: { ko: "포지션스 베를린 2026에서 만난 작가", en: "Artists shown at POSITIONS Berlin" },
    artists: [
      {
        slug: "betty-moon",
        name: { ko: "사진작가 베티문", en: "Betty Moon" },
        text: {
          ko: "한지에 사진을 인화하는 작업으로 빛과 시간이 머문 장면을 담습니다. 포지션스 베를린에서는 한지 인화 작품과 새 연작을 함께 걸었습니다.",
          en: "Betty Moon prints photographs on hanji, Korean paper, to hold scenes where light and time have settled. At POSITIONS Berlin, hanji prints hung beside a new series.",
        },
        works: [
          { href: "/shop/bettymoon-murmur", label: { ko: "출품작 Mur Mur", en: "Mur Mur" } },
          { href: "/shop/bettymoon-tableisready", label: { ko: "출품작 Table is Ready", en: "Table is Ready" } },
        ],
      },
      {
        slug: "young-jae-lee",
        name: { ko: "유리작가 이영재", en: "Young Jae Lee" },
        text: {
          ko: "유리 캐스팅을 중심으로 퓨징도 함께 씁니다. 집과 배의 형태를 유리로 만들어 지나가는 빛과 시간이 잠시 머물 자리를 만듭니다.",
          en: "Lee works mainly in casting, and also in fusing. Houses and boats made of glass become places where passing light and time can rest for a moment.",
        },
        works: [
          { href: "/shop/youngjaelee-dawn", label: { ko: "출품작 dawn", en: "dawn" } },
          { href: "/shop/youngjaelee-citylandscape2", label: { ko: "출품작 도시풍경", en: "City Landscape" } },
        ],
      },
      {
        slug: "byeong-gwan-seo",
        name: { ko: "조각가 서병관", en: "Byeong Gwan Seo" },
        text: {
          ko: "철을 두드리고 용접해 사과를 만드는 선악과 연작을 이어 가고 있습니다. 포지션스 베를린에서는 철 조각과 평면 작업을 함께 선보였습니다.",
          en: "Seo continues The Forbidden Fruit, a series of apples forged and welded from steel. At POSITIONS Berlin, steel sculptures were shown together with works on canvas.",
        },
        works: [
          { href: "/shop/w81", label: { ko: "출품작 선악과", en: "The Forbidden Fruit" } },
          { href: "/shop/w78", label: { ko: "출품작 선악과(베어 문 사과)", en: "The Forbidden Fruit (bitten apple)" } },
        ],
      },
    ],
    // 참고 목록은 화면에 넣지 않음 (사용자 2026-12-30). 출처: positions.de, positions.de/ueber-uns.html, positions.de/positions-berlin-en.html (2026-12-30 확인)
    sources: [],
  },
  {
    slug: "steel-sculpture-forging-welding",
    seoTitle: "철 조각은 어떻게 만들까: 단조와 용접, 관리법까지 | FOEM 포엠",
    description:
      "달궈서 두드리면 단조, 불꽃으로 녹여 이으면 용접입니다. 철 조각을 만드는 두 방법과 용접 조각의 시작, 집에서 녹을 막는 관리법을 실제 작품과 함께 알려드립니다.",
    title: {
      ko: "철 조각은 어떻게 만들고, 어떻게 관리할까",
      en: "How Is Steel Sculpture Made, and How Do You Care for It?",
    },
    lead: {
      ko: "철 조각은 주로 두 가지 방법으로 만듭니다. 달군 철을 두드려 모양을 잡는 단조, 그리고 불꽃으로 철을 녹여 잇는 용접입니다. 완성된 뒤에는 습기와 손자국을 피하는 것이 관리의 핵심입니다.",
      en: "Steel sculpture is made mainly in two ways: forging, which shapes heated metal with a hammer, and welding, which melts metal with a flame to join it. Once the work is finished, the key to its care is keeping away moisture and fingerprints.",
    },
    category: { ko: "조각", en: "Sculpture" },
    date: "2026-12-30",
    cover: {
      src: `${STEEL}/byeong-gwan-seo-forbidden-fruit-steel-apples-pair.webp`,
      width: 1500,
      height: 1000,
      alt: { ko: "나무 받침 위에 놓인 철 사과 심과 한 입 베어 문 철 사과, 서병관 선악과 연작", en: "Two works from Byeong Gwan Seo's The Forbidden Fruit series, a steel apple core and a bitten steel apple on wooden bases" },
      caption: { ko: "단조와 용접으로 만든 철 사과. 서병관, 선악과 연작", en: "Steel apples, forged and welded. Byeong Gwan Seo, The Forbidden Fruit series" },
      href: "/artists/byeong-gwan-seo",
    },
    shareImage: `${STEEL}/share-v3.jpg`,
    body: [
      { type: "h2", text: { ko: "단조와 용접을 한눈에 비교하기", en: "Forging and welding side by side" } },
      {
        type: "table",
        head: [
          { ko: "", en: "" },
          { ko: "단조", en: "Forging" },
          { ko: "용접", en: "Welding" },
        ],
        rows: [
          [
            { ko: "만드는 법", en: "Method" },
            { ko: "달궈서 두드리기", en: "Heated and hammered" },
            { ko: "녹여서 잇기", en: "Melted and joined" },
          ],
          [
            { ko: "철의 상태", en: "State of the metal" },
            { ko: "녹지 않고 부드러워짐", en: "Softened, not melted" },
            { ko: "닿은 부분이 녹음", en: "Melted at the joint" },
          ],
          [
            { ko: "주로 쓰는 도구", en: "Main tools" },
            { ko: "화로, 모루, 망치", en: "Forge, anvil, hammer" },
            { ko: "불대와 가스, 또는 전기", en: "Torch and gas, or electricity" },
          ],
          [
            { ko: "잘 나오는 형태", en: "Suited to" },
            { ko: "휘어진 면과 덩어리", en: "Curved planes and mass" },
            { ko: "선, 그물, 빈 공간", en: "Lines, lattices, open space" },
          ],
        ],
      },
      { type: "h2", text: { ko: "단조: 달군 철을 두드린다", en: "Forging: hammering heated metal" } },
      {
        type: "p",
        text: {
          ko: "철을 붉게 달구면 녹기 전에도 부드러워집니다. 강철은 대략 900도 안팎에서 어두운 붉은색을 띠는데, 이때 두드리면 차가울 때보다 훨씬 쉽게 휘고 늘어납니다. 식으면 다시 단단해지므로 달구고 두드리는 일을 여러 번 되풀이합니다.",
          en: "Red-hot steel softens well before it melts. At around 900°C it glows a dull red, and under the hammer it bends and stretches far more easily than when cold. It hardens again as it cools, so the artist heats and strikes it many times over.",
        },
      },
      { type: "h2", text: { ko: "용접: 불꽃으로 철을 녹여 잇는다", en: "Welding: joining metal with a flame" } },
      {
        type: "p",
        text: {
          ko: "조각가들이 오래 써 온 방법 가운데 하나가 산소와 아세틸렌 가스를 섞어 태우는 용접입니다. 불꽃의 온도는 약 3,200도로, 1,500도 안팎에서 녹는 강철을 녹이기에 충분합니다. 불대를 손에 들고 녹이는 자리를 직접 옮겨 가며 작업합니다.",
          en: "One method sculptors have long used burns a mix of oxygen and acetylene gas. The flame reaches about 3,200°C, more than enough to melt steel, whose melting point is around 1,500°C. The artist holds the torch and moves the molten point by hand.",
        },
      },
      {
        type: "p",
        text: {
          ko: "용접을 쓰면 가는 철을 한 줄씩 이어 형태를 세울 수 있습니다. 그래서 속을 채우지 않고도 부피를 만들 수 있고, 빈 공간까지 작품의 일부가 됩니다.",
          en: "Welding lets a form be built from thin steel, one line at a time. Volume can be made without filling it in, and the empty space becomes part of the work.",
        },
      },
      {
        type: "image",
        image: {
          src: `${STEEL}/byeong-gwan-seo-forbidden-fruit-welded-steel-lines-detail.webp`,
          width: 1500,
          height: 1000,
          alt: { ko: "가는 철선이 용접으로 이어진 부분과 바닥에 비친 그물 그림자, 서병관 선악과", en: "Detail of thin steel lines joined by welding, with a net of shadows below, The Forbidden Fruit by Byeong Gwan Seo" },
          caption: { ko: "철선을 한 줄씩 용접해 이은 부분. 서병관, 선악과(부분), 40 × 14 × 37 cm, 2026", en: "Steel lines welded one by one. Byeong Gwan Seo, The Forbidden Fruit (detail), 40 × 14 × 37 cm, 2026" },
          href: "/shop/w81",
        },
      },
      { type: "h2", text: { ko: "용접은 언제부터 조각이 되었을까", en: "When did welding become sculpture?" } },
      {
        type: "p",
        text: {
          ko: "용접 조각은 20세기에 시작됐습니다. 스페인 조각가 훌리오 곤살레스는 1918년 파리 근교의 르노 공장에서 용접을 배웠습니다. 1928년부터 1931년까지는 피카소가 철 조각을 만드는 일을 도왔고, 그 경험은 자신의 철 조각으로 이어졌습니다. 그는 이런 작업을 ‘공간에 그리는 드로잉’이라고 불렀습니다.",
          en: "Welded sculpture began in the 20th century. The Spanish sculptor Julio González learned welding in 1918 at the Renault factory near Paris. From 1928 to 1931 he helped Picasso make sculptures in iron, an experience that led on to his own. He called this way of working “drawing in space.”",
        },
      },
      { type: "h2", text: { ko: "작품을 볼 때 살펴볼 곳", en: "What to look for" } },
      {
        type: "list",
        items: [
          { ko: "이음매: 녹았다 굳은 자국이 방울이나 물결처럼 남아 있으면 용접한 자리입니다.", en: "Joints: beads or ripples of metal that melted and set mark a weld." },
          { ko: "표면: 망치 자국이나 완만하게 휜 면은 두드려 만든 흔적일 수 있습니다.", en: "Surface: hammer marks and gently curved planes can be signs of forging." },
          { ko: "빈 곳: 철이 없는 자리로 벽과 그림자가 어떻게 보이는지도 함께 보세요.", en: "Openings: notice how the wall and shadows appear where there is no metal." },
        ],
      },
      {
        type: "images",
        images: [
          {
            src: `${STEEL}/byeong-gwan-seo-forbidden-fruit-bitten-apple-surface-detail.webp`,
            width: 1000,
            height: 1500,
            alt: { ko: "한 입 베어 문 철 사과의 매끈한 겉면과 거칠게 녹은 속, 서병관 선악과 부분", en: "Detail of a bitten steel apple, smooth outside and roughly melted inside, The Forbidden Fruit by Byeong Gwan Seo" },
            caption: { ko: "매끈한 겉면과 녹았다 굳은 속. 서병관, 선악과(부분), 19 × 18 × 22 cm, 2026", en: "A smooth skin and a melted, set core. Byeong Gwan Seo, The Forbidden Fruit (detail), 19 × 18 × 22 cm, 2026" },
            href: "/shop/w78",
          },
          {
            src: `${STEEL}/byeong-gwan-seo-forbidden-fruit-apple-core-weld-detail.webp`,
            width: 1000,
            height: 1500,
            alt: { ko: "용접 자국이 물결처럼 겹친 철 사과 심의 표면, 서병관 선악과 부분", en: "Detail of a steel apple core with weld marks layered like ripples, The Forbidden Fruit by Byeong Gwan Seo" },
            caption: { ko: "물결처럼 겹친 용접 자국. 서병관, 선악과 연작(부분)", en: "Weld marks layered like ripples. Byeong Gwan Seo, The Forbidden Fruit series (detail)" },
          },
        ],
      },
      { type: "h2", text: { ko: "집에서 철 조각을 관리하는 법", en: "Caring for steel sculpture at home" } },
      {
        type: "list",
        items: [
          { ko: "건조한 곳에 둡니다. 실내에서는 보통 상대습도가 65%를 넘을 때 철에 녹이 습니다. 욕실 근처나 지하실은 피하세요.", en: "Keep it dry. Indoors, iron usually begins to rust above about 65% relative humidity, so avoid bathrooms and basements." },
          { ko: "맨손으로 자주 만지지 않습니다. 피부의 염분과 기름이 녹의 시작이 될 수 있습니다.", en: "Avoid frequent handling with bare hands. Salts and oils from the skin can start corrosion." },
          { ko: "먼지는 마른 부드러운 천이나 붓으로 가볍게 털어 냅니다. 물걸레는 쓰지 않습니다.", en: "Remove dust lightly with a dry, soft cloth or brush. Do not use a wet cloth." },
          { ko: "가루처럼 떨어지는 녹이 보이면 직접 닦아 내지 말고 갤러리나 보존 전문가에게 문의하세요.", en: "If you see loose, powdery rust, do not scrub it. Ask the gallery or a conservator." },
        ],
      },
      {
        type: "p",
        text: {
          ko: "왁스로 표면을 보호하는 방법도 있지만, 작가가 이미 마감 처리를 했거나 일부러 남긴 색일 수 있습니다. 무엇이든 바르기 전에 작품을 구입한 곳에 먼저 확인하는 것이 안전합니다.",
          en: "Wax can protect bare metal, but the artist may already have finished the surface or left its color on purpose. Before applying anything, check with the place you bought the work.",
        },
      },
    ],
    artistsTitle: { ko: "이렇게 작업하는 작가가 있습니다", en: "An artist who works this way" },
    artists: [
      {
        slug: "byeong-gwan-seo",
        name: { ko: "조각가 서병관", en: "Byeong Gwan Seo" },
        text: {
          ko: "아세틸렌 용접을 중심으로 단조도 함께 씁니다. 욕망을 상징하는 사과를 철로 만들고 속을 비워, 욕망이 지나간 자리와 서로를 지탱하는 철의 모습을 「선악과」 연작에 담습니다.",
          en: "Seo works mainly in acetylene welding, and also in forging. In The Forbidden Fruit, the apple, a symbol of desire, is built in steel and hollowed out, showing what desire leaves behind and how the pieces of metal hold one another up.",
        },
        works: [
          { href: "/shop/w75", label: { ko: "용접 작품 선악과, 100 × 100 cm", en: "The Forbidden Fruit, welded steel, 100 × 100 cm" } },
          { href: "/shop/w76", label: { ko: "단조와 용접 작품 선악과", en: "The Forbidden Fruit, forged and welded steel" } },
        ],
      },
    ],
    // 참고 목록은 화면에서 빼기로 함 (사용자 2026-12-30). 출처: TWI, Linde, Peggy Guggenheim Collection, Banco de España, Canadian Conservation Institute — git 기록 c70d7c4
    sources: [],
  },
  {
    slug: "glass-casting",
    seoTitle: "유리 캐스팅이란? 틀을 만들고 가마에서 녹이는 과정 | FOEM 포엠",
    description:
      "유리 캐스팅은 틀 안에 유리를 채워 가마에서 녹여 형태를 얻는 기법입니다. 블로잉·퓨징과의 차이, 원형부터 연마까지의 과정, 작품을 볼 때 살펴볼 곳과 관리법을 유리작가 이영재의 작업 과정과 함께 알려드립니다.",
    title: {
      ko: "유리 캐스팅은 어떻게 만들까",
      en: "How Is Cast Glass Made?",
    },
    lead: {
      ko: "유리 캐스팅은 만들고 싶은 모양의 틀에 유리를 채우고 가마에서 녹여 형태를 얻는 기법입니다. 틀을 만들고, 유리를 녹이고, 며칠에 걸쳐 천천히 식힌 뒤 갈아서 마무리합니다. 속이 꽉 찬 유리라서 두께에 따라 색이 짙어지고 옅어집니다.",
      en: "Glass casting gives glass its form by filling a mold and melting it in a kiln. The artist makes the mold, melts the glass, lets it cool slowly over several days, then grinds and polishes it. Because the glass is solid, its color deepens and lightens with its thickness.",
    },
    category: { ko: "유리", en: "Glass" },
    date: "2026-12-28",
    updated: "2026-12-30",
    cover: {
      src: `${GLASS}/young-jae-lee-dawn-glass-casting.webp`,
      width: 1600,
      height: 1067,
      alt: { ko: "유리 캐스팅으로 만든 파란 집 모양 작품, 이영재 dawn", en: "dawn by Young Jae Lee, a blue house form in cast glass" },
      caption: { ko: "유리 캐스팅. 이영재, dawn, 17 × 28 × 9 cm, 2023", en: "Glass casting. Young Jae Lee, dawn, 17 × 28 × 9 cm, 2023" },
      href: "/shop/youngjaelee-dawn",
    },
    shareImage: `${GLASS}/share.jpg`,
    body: [
      { type: "h2", text: { ko: "유리를 만드는 세 가지 방법", en: "Three ways to shape glass" } },
      {
        type: "p",
        text: {
          ko: "유리 작품은 주로 세 가지 방법으로 만듭니다. 틀 안에서 녹이는 캐스팅, 녹은 유리에 숨을 불어 넣는 블로잉, 유리 조각을 겹쳐 가마에서 붙이는 퓨징입니다. 이 글에서는 캐스팅을 자세히 다루고, 블로잉과 퓨징은 따로 소개합니다.",
          en: "Glass works are made mainly in three ways: casting, which melts glass in a mold; blowing, which inflates molten glass with breath; and fusing, which layers pieces of glass and joins them in a kiln. This article looks closely at casting. Blowing and fusing will have their own articles.",
        },
      },
      {
        type: "table",
        head: [
          { ko: "", en: "" },
          { ko: "캐스팅", en: "Casting" },
          { ko: "블로잉", en: "Blowing" },
          { ko: "퓨징", en: "Fusing" },
        ],
        rows: [
          [
            { ko: "만드는 법", en: "Method" },
            { ko: "틀 안에서 녹이기", en: "Melted in a mold" },
            { ko: "숨을 불어 부풀리기", en: "Inflated with breath" },
            { ko: "조각을 겹쳐 붙이기", en: "Layered and joined" },
          ],
          [
            { ko: "주로 쓰는 도구", en: "Main tools" },
            { ko: "틀과 가마", en: "Mold and kiln" },
            { ko: "긴 파이프와 용해로", en: "Blowpipe and furnace" },
            { ko: "색유리와 가마", en: "Colored glass and kiln" },
          ],
          [
            { ko: "흔한 형태", en: "Typical form" },
            { ko: "속이 찬 덩어리", en: "Solid mass" },
            { ko: "속이 빈 둥근 형태", en: "Hollow, rounded" },
            { ko: "납작한 판과 색면", en: "Flat panel, color fields" },
          ],
          [
            { ko: "빛의 느낌", en: "Light" },
            { ko: "안에 머문다", en: "Held inside" },
            { ko: "맑게 지나간다", en: "Passes clearly" },
            { ko: "색을 띠고 비친다", en: "Tinted by color" },
          ],
        ],
      },
      { type: "h2", text: { ko: "캐스팅 과정: 원형에서 완성까지", en: "The casting process, from model to finished work" } },
      {
        type: "p",
        text: {
          ko: "먼저 완성될 작품과 똑같은 모양을 왁스로 깎아 원형을 만듭니다. 이 원형의 모서리와 면이 그대로 유리에 옮겨집니다.",
          en: "1. The model. The artist carves the exact shape of the finished work in wax. Every edge and surface of this model will carry over into the glass.",
        },
      },
      {
        type: "p",
        text: {
          ko: "다음으로 원형을 둘러싼 뒤 열에 견디는 석고를 부어 굳힙니다. 이 틀이 가마 안에서 녹은 유리를 받아 냅니다.",
          en: "2. The mold. The model is enclosed and covered with heat-resistant plaster. Once set, this mold will hold the molten glass in the kiln.",
        },
      },
      {
        type: "images",
        images: [
          {
            src: `${GLASS}/young-jae-lee-glass-casting-01-wax-model.webp`,
            width: 1280,
            height: 720,
            alt: { ko: "왁스 원형을 손으로 다듬는 모습", en: "Hands refining a wax model" },
            caption: { ko: "1. 왁스 원형 다듬기. 이영재 작업 과정", en: "1. Refining the wax model. Young Jae Lee at work" },
          },
          {
            src: `${GLASS}/young-jae-lee-glass-casting-02-plaster-mold.webp`,
            width: 1280,
            height: 720,
            alt: { ko: "틀을 뜨기 위해 석고 가루를 물에 붓는 모습", en: "Plaster powder poured into water to make a mold" },
            caption: { ko: "2. 틀을 뜰 석고 섞기. 이영재 작업 과정", en: "2. Mixing plaster for the mold. Young Jae Lee at work" },
          },
        ],
      },
      {
        type: "p",
        text: {
          ko: "틀이 굳으면 열을 가해 안의 왁스를 녹여 빼냅니다. 원형이 있던 자리가 비어 작품 모양의 빈 공간이 남습니다.",
          en: "3. Removing the model. When the mold has set, heat melts the wax out. What remains is an empty space in the shape of the work.",
        },
      },
      {
        type: "p",
        text: {
          ko: "빈 틀 위에는 유리 덩어리를 수북이 쌓습니다. 유리는 녹으면 부피가 줄어들기 때문에 틀보다 넉넉하게 올립니다. 어떤 색의 유리를 얼마나 넣느냐에 따라 작품의 색이 정해집니다.",
          en: "4. Filling with glass. Chunks of glass are piled high on the empty mold. Glass settles as it melts, so the artist adds more than the mold seems to need. The color and amount of glass decide the color of the work.",
        },
      },
      {
        type: "images",
        images: [
          {
            src: `${GLASS}/young-jae-lee-glass-casting-03-wax-removal.webp`,
            width: 1280,
            height: 720,
            alt: { ko: "열풍기로 틀 안의 왁스를 녹여 빼낸 조각들", en: "Wax pieces melted out of the mold with a heat gun" },
            caption: { ko: "3. 열로 왁스 원형 빼내기. 이영재 작업 과정", en: "3. Melting out the wax model. Young Jae Lee at work" },
          },
          {
            src: `${GLASS}/young-jae-lee-glass-casting-04-filling-glass.webp`,
            width: 1280,
            height: 720,
            alt: { ko: "석고 틀 위에 초록 유리 덩어리를 쌓는 손", en: "Gloved hands piling green glass chunks on a plaster mold" },
            caption: { ko: "4. 틀에 유리 덩어리 채우기. 이영재 작업 과정", en: "4. Filling the mold with glass. Young Jae Lee at work" },
          },
        ],
      },
      {
        type: "p",
        text: {
          ko: "이제 틀째 가마에 넣고 850~900도 정도까지 올리면 유리가 녹아 틀 안을 채웁니다. 그다음이 더 중요합니다. 갑자기 식으면 안쪽에 힘이 남아 금이 가기 때문에 온도를 아주 천천히 내립니다. 이 과정을 서냉이라고 하고, 작품이 두꺼울수록 며칠씩 걸립니다.",
          en: "5. Melting and cooling. The mold goes into the kiln, and at around 850 to 900°C the glass melts and fills it. What follows matters even more. Glass that cools too fast keeps stress inside and cracks, so the temperature is lowered very slowly. This step is called annealing, and for thick works it takes days.",
        },
      },
      {
        type: "p",
        text: {
          ko: "다 식으면 석고 틀을 깨서 유리를 꺼냅니다. 갓 나온 유리는 표면이 뿌옇기 때문에 거친 것부터 고운 것까지 차례로 갈고 닦아 투명한 면과 반투명한 면을 만듭니다.",
          en: "6. Breaking the mold and polishing. Once cool, the plaster is broken away. Fresh from the mold the glass is cloudy, so it is ground and polished, from coarse to fine, until some faces turn clear and others stay softly frosted.",
        },
      },
      {
        type: "images",
        images: [
          {
            src: `${GLASS}/young-jae-lee-glass-casting-05-kiln.webp`,
            width: 1280,
            height: 720,
            alt: { ko: "유리를 채운 틀이 가마 안에 놓인 모습", en: "A glass-filled mold placed inside the kiln" },
            caption: { ko: "5. 가마에 넣기. 이영재 작업 과정", en: "5. Into the kiln. Young Jae Lee at work" },
          },
          {
            src: `${GLASS}/young-jae-lee-glass-casting-06-finishing.webp`,
            width: 1280,
            height: 720,
            alt: { ko: "꺼낸 유리 작품을 연마하는 모습", en: "Polishing a cast glass piece" },
            caption: { ko: "6. 꺼낸 유리 갈고 닦기. 이영재 작업 과정", en: "6. Grinding and polishing. Young Jae Lee at work" },
          },
        ],
      },
      { type: "h2", text: { ko: "두께에 따라 색이 달라지는 이유", en: "Why the color changes with thickness" } },
      {
        type: "p",
        text: {
          ko: "캐스팅 유리는 속이 꽉 차 있어서 빛이 유리 안을 오래 지나갑니다. 빛이 지나는 길이 길수록 색이 짙어지기 때문에, 같은 유리라도 두꺼운 곳은 깊은 색, 얇은 모서리는 밝은 색으로 보입니다. 보는 각도와 들어오는 빛이 바뀌면 색도 함께 바뀝니다.",
          en: "Cast glass is solid, so light travels a long way through it. The longer the path, the deeper the color, so thick parts look deep while thin edges look light. When the viewing angle or the light changes, the color changes too.",
        },
      },
      {
        type: "image",
        image: {
          src: `${GLASS}/young-jae-lee-afternoon-cast-glass-thickness.webp`,
          width: 1600,
          height: 1067,
          alt: { ko: "두꺼운 아랫부분은 짙고 얇은 지붕 끝은 밝은 주황 유리 집, 이영재 afternoon", en: "afternoon by Young Jae Lee, an orange glass house, deep where thick and light at the thin roof edge" },
          caption: { ko: "두꺼운 곳은 짙고 얇은 곳은 밝습니다. 이영재, afternoon, 23 × 11.5 × 27 cm, 2023", en: "Deep where thick, light where thin. Young Jae Lee, afternoon, 23 × 11.5 × 27 cm, 2023" },
          href: "/shop/youngjaelee-afternoon2",
        },
      },
      { type: "h2", text: { ko: "작품을 볼 때 살펴볼 곳", en: "What to look for" } },
      {
        type: "list",
        items: [
          { ko: "두꺼운 곳과 얇은 곳의 색 차이를 보세요. 캐스팅 유리만의 깊이가 드러납니다.", en: "The difference in color between thick and thin parts, where the depth of cast glass shows." },
          { ko: "투명하게 닦은 면과 뿌옇게 남긴 면을 비교해 보세요. 작가가 빛을 어디로 들이고 어디서 머물게 했는지 보입니다.", en: "Clear polished faces against frosted ones, which show where the artist lets light in and where it rests." },
          { ko: "안쪽에 작은 기포가 보일 수 있습니다. 유리가 녹는 동안 자연스럽게 생긴 흔적입니다.", en: "Small bubbles inside, natural traces of melting that are part of the material, not flaws." },
        ],
      },
      {
        type: "images",
        images: [
          {
            src: `${GLASS}/young-jae-lee-may12-detail.webp`,
            width: 1068,
            height: 1600,
            alt: { ko: "유리 안에 분홍 색이 구름처럼 번진 부분, 이영재 May 12", en: "Detail of May 12 by Young Jae Lee, pink color drifting like clouds inside the glass" },
            caption: { ko: "유리 안에 번진 색과 작은 기포. 이영재, May 12(부분), 18 × 8 × 11 cm, 2022", en: "Color and small bubbles inside the glass. Young Jae Lee, May 12 (detail), 18 × 8 × 11 cm, 2022" },
            href: "/shop/youngjaelee-may12",
          },
          {
            src: `${GLASS}/young-jae-lee-dreams01-detail.webp`,
            width: 1067,
            height: 1600,
            alt: { ko: "위에서 본 길쭉한 주황 유리 배, 이영재 dreams 01", en: "dreams 01 by Young Jae Lee, a long amber glass boat seen from above" },
            caption: { ko: "가장자리로 갈수록 밝아지는 색. 이영재, dreams 01(부분), 36 × 5 × 5.5 cm, 2025", en: "Color that lightens toward the edges. Young Jae Lee, dreams 01 (detail), 36 × 5 × 5.5 cm, 2025" },
            href: "/shop/youngjaelee-dreams01",
          },
        ],
      },
      { type: "h2", text: { ko: "집에서 두고 관리하는 법", en: "Caring for it at home" } },
      {
        type: "list",
        items: [
          { ko: "창가나 조명 가까이 두면 하루 동안 달라지는 색을 볼 수 있습니다. 다만 난로나 에어컨 바람이 바로 닿는 곳처럼 온도가 갑자기 바뀌는 자리는 피하세요.", en: "Near a window or a lamp you can watch the color change through the day. Avoid spots with sudden temperature changes, such as right by a heater or air conditioner." },
          { ko: "먼지는 부드러운 천으로 닦고, 손자국은 물에 적신 천으로 닦은 뒤 마른 천으로 마무리합니다.", en: "Wipe dust with a soft cloth. For fingerprints, use a damp cloth and dry with a clean one." },
          { ko: "옮길 때는 두 손으로 바닥을 받쳐 듭니다. 단단해 보여도 모서리는 부딪히면 깨질 수 있습니다.", en: "Lift it with both hands under the base. It looks solid, but its edges can chip if knocked." },
        ],
      },
      {
        type: "image",
        image: {
          src: `${GLASS}/young-jae-lee-dream02-light-shadow.webp`,
          width: 1600,
          height: 1067,
          alt: { ko: "빛을 받아 바닥에 초록 그림자를 드리운 유리 배, 이영재 Dream 02", en: "Dream 02 by Young Jae Lee casting a green shadow in the light" },
          caption: { ko: "빛이 드는 자리에서는 그림자에도 색이 생깁니다. 이영재, Dream 02, 36.5 × 8.5 × 6 cm, 2026", en: "In the light, even the shadow takes on color. Young Jae Lee, Dream 02, 36.5 × 8.5 × 6 cm, 2026" },
          href: "/shop/youngjaelee-dream02",
        },
      },
    ],
    artistsTitle: { ko: "이렇게 작업하는 작가가 있습니다", en: "An artist who works this way" },
    artists: [
      {
        slug: "young-jae-lee",
        name: { ko: "유리작가 이영재", en: "Young Jae Lee" },
        text: {
          ko: "유리 캐스팅을 중심으로 작업합니다. 집과 배의 형태를 유리로 만들어 지나가는 빛과 시간이 잠시 머물 자리를 만듭니다. 이 글의 과정 사진은 이영재 작가의 작업 영상에서 가져왔습니다.",
          en: "Lee works mainly in cast glass. Houses and boats made of glass become places where passing light and time can rest for a moment. The process photos in this article come from a film of Lee at work.",
        },
        works: [
          { href: "/shop/youngjaelee-dawn", label: { ko: "캐스팅 작품 dawn", en: "dawn, cast glass" } },
          { href: "/shop/youngjaelee-hope", label: { ko: "캐스팅 작품 hope", en: "hope, cast glass" } },
        ],
      },
    ],
    // 참고 목록은 화면에서 빼기로 함 (사용자 2026-12-30). 출처: UrbanGlass, Glass Glossary (urbanglass.org/classes/glossary-of-terms)
    sources: [],
  },
];

export const insightPath = (x: Pick<Insight, "slug">) => `/insights/${x.slug}`;
export const getInsight = (slug: string) => INSIGHTS.find((x) => x.slug === slug);
export const insightsByArtist = (artistSlug: string) => INSIGHTS.filter((x) => x.artists.some((a) => a.slug === artistSlug));
