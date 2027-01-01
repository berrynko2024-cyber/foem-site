/**
 * 작가 페이지에 보이는 소개문과 이력 (2026-12-28, 작가 CV 기준).
 * 검색엔진은 화면에 보이는 글을 가장 중요하게 보므로 이미지가 아닌 글자로 둔다.
 * 한글 공식 명칭이 확인되지 않은 기관·상 이름은 CV의 영문 그대로 적고, 확인되면 ko를 추가할 것.
 */
type Line = { ko?: string; en: string };

export type ArtistProfile = {
  introKo: string;
  introEn: string;
  /** 개인전·단체전 횟수 (모르면 생략) */
  counts?: Line;
  exhibitions: (Line & { year: number; href?: string; fair?: FairEvent })[];
  awards: Line[];
  /** 작업 방식 설명 (선택) */
  method?: { titleKo: string; titleEn: string; ko: string; en: string };
};

/** 작가가 참여한 아트페어 (JSON-LD performerIn용, 작가 ↔ 페어 연결) */
export type FairEvent = {
  name: string;
  startDate: string;
  endDate: string;
  place: string;
  city: string;
  country: string;
};

const BERLIN = {
  year: 2026,
  ko: "포지션스 베를린 아트페어 2026 (POSITIONS Berlin), 포엠 부스 A31, 베를린",
  en: "POSITIONS Berlin Art Fair 2026, FOEM booth A31, Berlin",
  href: "/art-fair/positions-berlin-2026",
  fair: {
    name: "POSITIONS Berlin Art Fair 2026",
    startDate: "2026-09-10",
    endDate: "2026-09-13",
    place: "Flughafen Tempelhof",
    city: "Berlin",
    country: "DE",
  },
};
const TIDE = {
  year: 2026,
  ko: "「A Constant T.I.D.E of Beauty」, Eun Gallery, 서울",
  en: "A Constant T.I.D.E of Beauty, Eun Gallery, Seoul",
};

export const ARTIST_PROFILE: Record<string, ArtistProfile> = {
  "betty-moon": {
    introKo:
      "베티문(문유경)은 사물과 교감하는 순간을 기다려 담는 파인아트 사진작가입니다. 뉴욕에서 15년 이상 활동했고, 2022년부터 서울에서 베티문 스튜디오를 운영합니다. 한지에 인화한 「Beyond the Frame」 연작이 대표작입니다.",
    introEn:
      "Betty Moon is a fine art photographer who waits for the moment of connection with her subject. Moon worked in New York for more than 15 years, has run Betty Moon Studio in Seoul since 2022, and is known for Beyond the Frame, a series printed on hanji, traditional Korean paper.",
    counts: { ko: "개인전 7회, 단체전 40회 이상", en: "7 solo and over 40 group exhibitions" },
    exhibitions: [
      BERLIN,
      {
        year: 2026,
        ko: "초대 개인전 「Lingering Gaze, Remaining Records」, LOOK-IN-SIDE GALLERY",
        en: "Lingering Gaze, Remaining Records (invitational solo), LOOK-IN-SIDE GALLERY",
      },
      {
        year: 2026,
        ko: "초대 개인전 「Beyond the Frame: The Story Begins Anew」, NJ Gallery",
        en: "Beyond the Frame: The Story Begins Anew (invitational solo), NJ Gallery",
      },
      { year: 2026, en: "Painting with Light (duo), Suwon Manseok Museum of Art" },
      {
        year: 2026,
        ko: "「Korean Contemporary Art」, 주튀르키예 한국문화원",
        en: "Korean Contemporary Art, Korean Cultural Center in Türkiye",
      },
      { year: 2026, ko: "ARTANKARA, 앙카라", en: "ARTANKARA Art Fair, Ankara" },
    ],
    awards: [
      { en: "Excellence Award, 26th Korea Horse Racing Association Horse Photography Competition" },
      { en: "Bronze Award, 10th KAPA International Advertising Photography Competition" },
      { en: "Grand Prize, 1st Daegu Collection Photography Competition" },
    ],
  },
  "byeong-gwan-seo": {
    introKo:
      "서병관 작가는 불대를 붓처럼 쓰는 조각가입니다. 3,000도가 넘는 아세틸렌 불꽃으로 철을 녹이고 이어 붙여, 욕망의 상징인 사과를 해체하고 비워 냅니다. 대표작 「선악과(The Forbidden Fruit)」 연작은 욕망이 지나간 자리의 공허와, 상처 입은 철이 서로를 지탱하며 이루는 회복을 담습니다. 2026년 프랑스 노르망디의 라 미제리코르드 아트센터 레지던시에 참여했습니다.",
    introEn:
      "Byeong Gwan Seo is a Korean sculptor who uses a welding torch like a brush. With an acetylene flame of over 3,000°C, Seo melts and joins iron to take apart and hollow out the apple, a symbol of human desire. The signature series, The Forbidden Fruit, holds both the emptiness desire leaves behind and the recovery found when wounded pieces of iron support one another. In 2026 Seo was an artist in residence at La Miséricorde Art Center in Normandy, France.",
    counts: { ko: "개인전 16회, 단체전 100회 이상", en: "16 solo and over 100 group exhibitions" },
    exhibitions: [
      BERLIN,
      {
        year: 2026,
        ko: "「Le Fruit défendu」, 라 미제리코르드 아트센터, 프랑스 노르망디",
        en: "Le Fruit défendu, La Miséricorde Art Center, Normandy, France",
      },
      { year: 2026, ko: "초대 개인전, 선경도서관, 수원", en: "Invited Solo Exhibition, Sunkyung Library, Suwon" },
      { year: 2026, ko: "초대 개인전, Gallery 151, 안양", en: "Invited Solo Exhibition, Gallery 151, Anyang" },
    ],
    awards: [
      { en: "Gyeonggi Artist Award, Korean Fine Arts Association" },
      { en: "Gyeonggi Young Selected Artist Award, Korean Fine Arts Association" },
      { en: "4th Gyeonggi Plastic Art Association Award (Solo Exhibition)" },
      { ko: "제15회 단원미술제 선정작가, 단원미술관", en: "15th Danwon Art Festival Selected Artist, Danwon Arts Museum" },
    ],
  },
  "young-jae-lee": {
    introKo:
      "유리작가 이영재는 유리 캐스팅을 중심으로 퓨징도 함께 쓰며, 지나가는 빛과 시간이 잠시 머물 자리를 만듭니다. 의미를 먼저 정하지 않고 유리를 만지고 빛을 통과시키며 작업하고, 조금 덜 다듬어 보는 사람의 감각이 들어올 여백을 남깁니다. 대표 연작은 잠시 머무는 집 「새벽」, 돛도 방향타도 없는 배 「Dream」, 물 위에 비친 불빛에서 시작해 퓨징으로 만든 「도시풍경」입니다. 이영재 작가는 프랑스 유리 전문 교육기관 CERFAV와 릴의 미술학교에서 공부했습니다.",
    introEn:
      "Young Jae Lee is a Korean glass artist who works mainly in glass casting, and also in fusing, to make places where passing light and time can rest for a moment. Lee begins without a fixed meaning, touching the glass and letting light through it, and leaves each piece slightly unfinished so the viewer has room to enter. Key series include Dawn, a house to pause in; Dream, a boat with no sail or rudder; and City Landscape, a fused-glass series that began with night lights reflected on water. Lee trained in France at CERFAV, a glass art school, and at the art school in Lille.",
    counts: { ko: "개인전 5회, 단체전 30회 이상", en: "5 solo and over 30 group exhibitions" },
    exhibitions: [
      BERLIN,
      TIDE,
      { year: 2025, ko: "「-다움(Authenticity)」, Noblesse Collection", en: "-Daum (Authenticity), Noblesse Collection" },
      { year: 2025, ko: "「Beyond the Mirror」, Gallery The Arte", en: "Beyond the Mirror, Gallery The Arte" },
    ],
    awards: [
      { ko: "청주국제공예비엔날레 2회 수상", en: "Awarded twice, Cheongju International Craft Biennale" },
      { en: "Award, Korea Glass Art Competition" },
    ],
    method: {
      titleKo: "유리 캐스팅과 퓨징",
      titleEn: "Glass Casting and Fusing",
      ko: "유리 공예가 이영재는 유리 공예의 여러 기법 가운데 캐스팅과 퓨징을 씁니다. 유리 캐스팅은 틀 안의 유리를 가마에서 녹인 뒤 천천히 식혀 형태를 얻는 기법입니다. 「새벽」, 「Dream」, 「afternoon」이 이 방식으로 만들어졌습니다. 유리 퓨징은 색유리 조각을 겹쳐 놓고 가마의 열로 하나로 붙이는 기법으로, 「도시풍경」에 쓰였습니다. 캐스팅은 덩어리 안에 빛을 머금고, 퓨징은 얇은 색의 겹으로 빛을 통과시킵니다.",
      en: "Among the techniques of glass craft, Young Jae Lee works in casting and fusing. In glass casting, glass is melted inside a mold in the kiln and cooled slowly until it holds its form. Dawn, Dream and afternoon are made this way. In fusing, pieces of colored glass are layered and joined by the heat of the kiln, the method used for City Landscape. Casting holds light within a solid body; fusing lets it pass through thin layers of color.",
    },
  },
  "jae-eun-jeong": {
    introKo:
      "정재은 작가는 「Interval」 연작으로 쉽게 사라지는 장소의 감각을 되살리는 회화 작가입니다. 캔버스에 쌓아 올린 선과 색면, 건축적 이미지는 과거의 기억과 현재가 부딪히는 지층이 됩니다. 보는 사람은 그 사이의 ‘간격’에서 하나로 고정되지 않은 시점으로 자유롭게 떠다니며 생각하게 됩니다. 홍익대학교 대학원 회화과 박사과정을 수료했고, 개인전을 17회 열었습니다.",
    introEn:
      "Jae Eun Jeong is a Korean painter who, in the Interval series, restores the sense of places too easily lost. Lines, color fields and architectural imagery build up in layers where past memory and present reality collide. In the interval between them, viewers drift freely among shifting viewpoints. Jeong completed Ph.D. coursework in painting at Hongik University and has held 17 solo exhibitions.",
    counts: { ko: "개인전 17회, 단체전 100회 이상", en: "17 solo and over 100 group exhibitions" },
    exhibitions: [
      { year: 2026, ko: "「Interval_GhostStructure」, Pal Gallery, 서울", en: "Interval_GhostStructure, Pal Gallery, Seoul" },
      { year: 2026, ko: "「Interval_city」, Myeongju Art Museum, 문경", en: "Interval_city, Myeongju Art Museum, Mungyeong" },
      TIDE,
      { year: 2026, ko: "「T.I.D.E x HA Gallery」, HA Gallery, 인천", en: "T.I.D.E x HA Gallery, HA Gallery, Incheon" },
      {
        year: 2026,
        ko: "특별전 「Together」, 대검찰청 1층 전시장, 서울",
        en: "Together (special exhibition), Supreme Prosecutors’ Office, Seoul",
      },
    ],
    awards: [
      { en: "Selected, Grand Art Exhibition of Korea" },
      { en: "Special Prize, Incheon Art Competition" },
      {
        ko: "경기문화재단·용인문화재단 「All Arts 31」 선정(팀)",
        en: "Selected (team), All Arts 31, Gyeonggi Cultural Foundation and Yongin Cultural Foundation",
      },
      { en: "Selected (team), Seongnam Projection Mapping Project" },
    ],
  },
  "hoe-yoon-choung": {
    // 2027-01-02 사용자 제공 소개를 AI 말투 없이 다시 씀. 전시·수상은 CV 받으면 추가
    introKo:
      "정회윤은 옻칠과 자개로 그림을 그리는 작가입니다. '버드나무 화가'로 불립니다. 나무와 삼베 위에 옻칠을 겹쳐 올리는 전통 공예 기법 목태칠기를 회화로 가져와, 한강과 사막, 소금호수 같은 풍경을 그립니다. 불교적 사유를 바탕에 두고, 풍경 안에 기억과 삶의 여정을 담습니다.",
    introEn:
      "Hoe Yoon Choung is a Korean artist who paints with lacquer and mother of pearl, and is known as the willow painter. Choung brings mogtae chilgi, a traditional craft of layering lacquer over wood and hemp cloth, into painting, depicting landscapes such as the Han River, deserts and salt lakes. Rooted in Buddhist thought, these landscapes carry memory and the journey of a life.",
    exhibitions: [],
    awards: [],
  },
};

const SERIES_NOTE = {
  fruit: {
    ko: "유혹의 상징인 사과를 해체해 욕망과 그 뒤에 남는 공허를 담은 연작입니다. 단단한 철을 불꽃으로 녹이고 이어 붙여, 속이 빈 뼈대가 서로를 지탱하게 만듭니다.",
    en: "The Forbidden Fruit takes apart the apple, a symbol of temptation, to hold desire and the emptiness it leaves behind. Iron is melted and welded until hollow frames support one another.",
  },
  dream: {
    ko: "어딘가로 향하면서 동시에 멈춰 있는 배의 형태를 유리로 만든 연작입니다. 돛도 방향타도 없이, 빛과 시간이 유리 안에 잠시 머물다 지나갑니다.",
    en: "Dream is a series of glass boats that seem to travel and stand still at once. With no sail or rudder, light and time rest in the glass and move on.",
  },
  city: {
    ko: "물 위에 비친 도시의 밤 불빛에서 시작된 연작입니다. 색유리의 간격과 반복, 두께의 차이로 불빛의 리듬을 남깁니다.",
    en: "City Landscape began with city lights reflected on water at night. The spacing, repetition and thickness of colored glass keep the rhythm of that light.",
  },
  interval: {
    ko: "사라져 가는 장소의 감각을 선과 색면, 건축적 이미지로 되살린 연작입니다. 보이지 않는 기억과 보이는 형태 사이의 간격을 여러 시점으로 보여 줍니다.",
    en: "Interval restores the sense of places being lost, using line, color fields and architectural imagery. It shows the gap between unseen memory and visible form from several viewpoints.",
  },
};

/** 작품 페이지에 붙는 연작 설명. 철 조각이 아닌 캔버스 「선악과」에는 붙이지 않는다. */
export function seriesNote(work: { artistId: string; title: string; medium?: string }) {
  const { artistId, title, medium } = work;
  if (artistId === "a6" && /^the forbidden fruit/i.test(title) && /steel|weld/i.test(medium ?? "")) return SERIES_NOTE.fruit;
  if (artistId === "a8" && /^dreams?\b/i.test(title)) return SERIES_NOTE.dream;
  if (artistId === "a8" && /^city landscape/i.test(title)) return SERIES_NOTE.city;
  if (artistId === "a7" && /^interval/i.test(title)) return SERIES_NOTE.interval;
  return undefined;
}
