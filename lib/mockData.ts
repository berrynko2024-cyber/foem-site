export type Artist = {
  id: string;
  slug: string;
  name: string;
  name_ko?: string;
  bio: string;
  bio_ko: string;
  photo: string;
  photoFilter?: string;
  instagram?: string;
  youtube?: string;
  statement?: string;
  statement_ko?: string;
  artworkCount: number;
  worksGrid?: 2;
  worksLayout?: 'portrait3-mixed';
  medium?: string;
};

export type Artwork = {
  id: string;
  /** 상세 URL용 (/shop/{slug}). 소문자·하이픈 없이 "작가-작품명" (예: bettymoon-murmur). 없으면 id 사용 */
  slug?: string;
  title: string;
  title_ko: string;
  description: string;
  description_ko: string;
  price: number;
  currency?: 'KRW' | 'USD' | 'EUR';
  category: "painting" | "photo" | "craft";
  images: string[];
  artistId: string;
  artistName: string;
  stock: number;
  isSold: boolean;
  year: number;
  medium?: string;
  dimensions?: string;
  orientation?: 'portrait' | 'landscape' | 'square';
  fillFrame?: boolean;
  priceDisplay?: string;
  /** 판매하지 않는 작품 — 가격·문의·장바구니를 숨기고 샵 목록에서 뺀다 */
  notForSale?: boolean;
  series?: string;
  emotions?: string[];
  artistStatement?: string;
};

export const artists: Artist[] = [
  {
    id: "a1",
    slug: "betty-moon",
    name: "Betty Moon",
    name_ko: "베티문 베티 문유경",
    bio: "I believe that a unique energy flows through all things. Therefore, when taking a photograph, I first wait for that quiet moment of communion with the object's energy. It is that brief instant when the texture of the air subtly shifts, and light and color organically change their direction. Only then does the connection with the object begin. The warm eye contact a horse silently offered me when I lifted my head on a Jeju Oreum. The single, gentle light waiting for me amidst the sunset when I returned to a remote lodge in the California desert. And those scenes that halted me as the flow of the air instantaneously changed. I follow these subtle signals of change, pressing the shutter hundreds of times. And finally, I arrive at that one single frame where both our moods are perfectly superimposed. Ultimately, photography is the act of capturing the moment when my senses and the world's senses most naturally communicate and resonate.",
    bio_ko: "나는 모든 사물에 고유한 에너지가 흐른다고 믿는다. 그래서 사진을 찍을 때, 먼저 그 에너지와 조용히 교감하는 순간을 기다린다. 공기의 결이 부드럽게 바뀌고, 빛과 색이 스스로 방향을 틀어가는 아주 짧은 순간 — 그때 비로소 대상과의 연결이 시작된다. 제주 오름에서 고개를 들었을 때 말 한 마리가 아무 말 없이 건네던 따뜻한 눈맞춤. 캘리포니아 사막에서, 인적이 드문 숙소로 돌아왔을 때 석양 사이로 기다리던 한 줄기의 따뜻한 불빛. 그리고 공기의 흐름이 순간적으로 바뀌며 나를 멈춰 세웠던 그 장면들. 나는 이런 미세한 변화의 신호를 따라 수백 번 셔터를 누른다. 그리고 마침내 서로의 무드가 완전히 포개지는 단 하나의 장면에 다다른다. 사진은 결국, 나와 세계의 감각이 가장 자연스럽게 교감하는 순간을 붙잡는 일이다.",
    photo: "/artists/betty-moon.jpg",
    instagram: "@bettymoon_art",
    youtube: "https://www.youtube.com/@bettymoonstudio",
    artworkCount: 10,
    worksGrid: 2,
    medium: "photography",
  },
  {
    id: "a6",
    slug: "byeong-gwan-seo",
    name: "Byeong Gwan Seo",
    name_ko: "서병관",
    bio: "Byeong Gwan Seo explores structure and absence through sculpture and spatial practice.",
    bio_ko: "서병관은 조각과 공간 실천을 통해 구조와 부재를 탐구합니다.",
    photo: "/artists/byeong-gwan-seo.jpg",
    artworkCount: 15,
    medium: "sculpture",
  },
  {
    id: "a7",
    slug: "jae-eun-jeong",
    name: "Jae Eun Jeong",
    name_ko: "정재은",
    bio: "Jae Eun Jeong's paintings hold suspended time — moments caught between breath and stillness.",
    bio_ko: "정재은의 회화는 정지된 시간을 품습니다 — 숨과 고요 사이에 포착된 순간들.",
    photo: "/artists/jae-eun-jeong.jpg",
    statement: "I seek to restore the sense of place—which is easily lost to economic logic—into a space for artistic contemplation that transcends physical boundaries, using the fundamental elements of painting and architectural imagery. The lines, color fields, and multi-layered strata constructed on the canvas form strata where memories of the past collide with the reality of the present. I wish to shatter the fixed visual frame through this \"interval\" between invisible memory and visible form, awaken a floating sensation of multiple perspectives, and allow viewers to experience the freedom of subjective thought that drifts freely.",
    statement_ko: "경제적 논리로 쉽게 상실되어가는 장소의 감각을 회화의 기본 요소와 건축적 이미지를 통해 물리적 경계를 넘어선 예술적 사유의 공간으로 복원하고자 한다. 캔버스 위에 구축된 선과 색면, 다층의 층위들은 과거의 기억과 현재의 실재가 충돌하는 지층이다. 이 보이지 않는 기억과 보이는 형태 사이의 '간격(Interval)'은 고정된 시각적 프레임을 깨부수고 다중 시점의 부유하는 감각을 일깨우고 자유롭게 유영하는 주체적 사유의 자유를 경험하게 하고 싶다.",
    instagram: "@jeongjaeeun1012",
    artworkCount: 16,
    medium: "painting",
  },
  {
    id: "a8",
    slug: "young-jae-lee",
    name: "Young Jae Lee",
    name_ko: "이영재",
    bio: "Young Jae Lee works with glass casting, coaxing light into form. Each piece begins as molten material and emerges as something caught between solid and translucent — an object that holds stillness while seeming on the verge of dissolving. Her works are vessels of time: moments solidified in glass, named after the quiet hours and seasons that shaped them.",
    bio_ko: "이영재는 유리 주조(glass casting) 작업을 한다. 녹아 있는 재료에서 출발해, 고체와 투명 사이 어딘가에 존재하는 형태를 끌어낸다. 그의 작품은 시간의 그릇이다 — 고요한 시간과 계절이 유리 속에 응고된, 사라지기 직전의 순간들.",
    photo: "/artists/young-jae-lee.png",
    photoFilter: "grayscale(100%)",
    artworkCount: 12,
    medium: "glass",
  },
  {
    // DB에는 아직 없음 (2026-12-21, 2027 리뉴얼 공개 때 DB에도 등록할 것)
    id: "a10",
    slug: "junghoon-jung",
    name: "Junghoon Jung",
    name_ko: "정정훈",
    bio: "Junghoon Jung (b. 1977, Seoul) is a glass artist who works mainly in blown glass. His forms hold tension and harmony in balance, shaped by gravity, centrifugal force and planned chance. He studied glass at Namseoul University and the Graduate School of Design, Kookmin University, and runs Hot Glass Studio.",
    bio_ko: "정정훈(1977년생, 서울)은 블로잉 기법을 중심으로 작업하는 유리 작가다. 중력과 원심력, 계획된 우연이 만든 형태 안에 긴장과 조화를 담는다. 남서울대학교와 국민대학교 디자인대학원에서 유리를 공부했고, Hot Glass Studio를 운영한다.",
    photo: "/artists/junghoon-jung.jpg",
    statement: "Reaction\n\nMy work began with a curiosity: to pare away an object's complex colors and forms, come closer to its essence, and see it anew. I arrange the balance and opposition of forces that arise as simple forms, colors and lines relate to one another, and build a unified whole. At its center are tension and harmony.\n\nMost of the works are made by blowing, a technique that turns hot, pliant glass into solid form. It asks for a high degree of skill and concentration, and for the quickness to accept the accident of a moment. Gravity and centrifugal force act on the maker's movements at once. Planned motion meets a momentary reaction, and together they make a planned chance.\n\nWhat results expresses the fundamental energy of the phenomena around us. With practiced hands I work the reaction to gravity, and hold the moment when centrifugal force passes beyond it, to reach a dreamlike form where traditional technique meets a new approach.",
    statement_ko: "Reaction\n\n나의 작업은 대상의 복잡한 색과 형태를 간결하게 덜어내, 본질에 다가가 새로운 시각으로 사물을 바라보려는 궁금증에서 시작되었다. 단순한 형태와 색, 선이 서로 관계 맺으며 만드는 힘의 균형과 대립을 배열하고 배치해 통일감 있는 형태를 만든다. 그 중심에는 '긴장과 조화'가 있다.\n\n작품은 대부분 뜨겁고 유연한 유리를 단단한 형태로 바꾸는 Blowing 기법으로 만든다. 이 기법은 고도의 숙련과 집중력, 그리고 순간의 우연을 받아들이는 순발력을 함께 요구한다. 제작자의 움직임에 중력과 원심력이 동시에 작용하며, 계획된 움직임과 순간적인 '반작용'이 맞물려 '계획된 우연'을 만들어 낸다.\n\n그 결과물은 우리 주변 현상의 근원적인 에너지를 표현한다. 숙련된 손으로 중력의 반작용을 다루고 원심력으로 중력을 넘어서는 순간을 붙잡아, 전통 기술과 새로운 방식이 만나는 몽환적인 조형미를 구현한다.",
    instagram: "@junghoonjung.art",
    artworkCount: 10,
    medium: "glass",
  },
  {
    // DB에는 아직 없음 (2026-12-21, 2027 리뉴얼 공개 때 DB에도 등록할 것)
    id: "a11",
    slug: "hoe-yoon-choung",
    name: "Hoe Yoon Choung",
    name_ko: "정회윤",
    bio: "Hoe Yoon Choung (b. 1976, Seoul) paints with natural lacquer and mother-of-pearl. Known as the willow painter, the artist extends the traditional craft of mogtae chilgi into painting, layering lacquer over wood and hemp to hold moments of wind, water and light. The artist has held 20 solo exhibitions.",
    bio_ko: "정회윤(1976년생, 서울)은 옻칠과 자개로 그림을 그리는 '버드나무 화가'다. 전통 기법 '목태칠기'를 회화로 확장해, 나무와 삼베 위에 옻칠을 겹쳐 바람과 물, 빛의 순간을 담는다. 개인전을 20회 열었다.",
    photo: "/artists/hoe-yoon-choung.jpg",
    statement: "I paint the wind.\n\nThe wind blows from where we first set out, through where we are now, to where we are headed. It joins the past to the future, and makes us ask who we are.\n\nI am a \"willow painter\" who paints with lacquer and mother-of-pearl. My work begins in moments of nature that cannot be held: wind, water, light. I borrow the landscapes of the Han River, the desert and the salt lake to speak of memory and the journey of a life.\n\nI have extended the traditional technique of mogtae chilgi into painting. I lay hemp cloth over wood and wrap it in lacquer and clay powder. On top I set mother-of-pearl, then layer lacquer countless times. In this repetition, the boundaries between nature and myself, past and present, grow faint.\n\nA swaying willow, light glinting on water, rising mist. I believe these changes are not a disappearance but another moment of life.\n\nI hope the work wakes senses forgotten in busy days, and becomes a quiet rest in the space where it stays.",
    statement_ko: "바람을 그립니다.\n\n우리가 처음 출발한 곳에서, 지금 머무는 곳을 지나, 앞으로 향할 곳까지 바람은 붑니다. 그 바람은 과거와 미래를 잇고, 우리가 누구인지 묻게 합니다.\n\n저는 옻칠과 자개로 그림을 그리는 '버드나무 화가'입니다. 바람, 물, 빛처럼 붙잡을 수 없는 자연의 찰나에서 작업을 시작합니다. 한강, 사막, 소금호수의 풍경을 빌려 기억과 삶의 여정을 이야기합니다.\n\n전통 기법 '목태칠기'를 회화로 확장했습니다. 나무에 삼베를 대고 옻칠과 토분으로 감쌉니다. 그 위에 자개를 붙이고 옻칠을 수없이 겹칩니다. 이 반복 속에서 자연과 나, 과거와 현재의 경계가 흐려집니다.\n\n흔들리는 버드나무, 물 위의 윤슬, 피어오르는 물안개. 저는 이 변화가 사라짐이 아니라 삶의 또 다른 순간이라고 믿습니다.\n\n바쁜 일상 속 잊고 있던 감각을 깨우고, 머무는 공간에 고요한 쉼이 되기를 바랍니다.",
    instagram: "@chounghoeyoon",
    artworkCount: 10,
    medium: "painting"
  },
  {
    // DB에는 아직 없음 (2026-12-23, 2027 리뉴얼 공개 때 DB에도 등록할 것)
    id: "a12",
    slug: "young-soo-lim",
    name: "Young Soo Lim",
    name_ko: "임영수",
    bio: "Young Soo Lim (b. 1963, Seoul) is a painter who works in mixed media on canvas. Through color, line and layered matière, the artist rebuilds the traces that memory and time leave behind, and in series such as Jirisan asks about human existence before the depth of nature. Lim has held 7 solo exhibitions and taken part in more than 10 group exhibitions.",
    bio_ko: "임영수(1963년생, 서울)는 캔버스 위에 혼합 재료로 작업하는 화가다. 색과 선, 겹겹이 쌓은 마티에르로 기억과 시간이 남긴 흔적을 다시 짓고, 「지리산」 연작처럼 자연의 깊이 앞에서 인간의 존재를 묻는다. 개인전 7회, 단체전 10회 이상에 참여했다.",
    photo: "/artists/young-soo-lim.jpg",
    statement: "Traces of Existence\nMemory, disappearance, and the forms left behind\n\nPeople, nature and space change and vanish without end in time. Yet what has disappeared remains as traces of memory and matter. I rebuild these traces through color, line and layered matière.\n\nThe layers of time and the silence of nature reveal the cycle of life and death, of becoming and vanishing. Before the endless depth of nature, I ask again about human existence and the meaning of life.",
    statement_ko: "존재의 흔적\n기억과 소멸, 그리고 남겨진 형상\n\n인간과 자연, 공간은 시간 속에서 끊임없이 변화하고 소멸한다. 그러나 사라진 존재는 기억과 물질의 흔적으로 남는다. 이러한 흔적을 색채와 선, 중첩된 마티에르를 통해 재구성한다.\n\n겹겹이 쌓인 시간과 자연의 침묵은 삶과 죽음, 생성과 소멸의 순환을 드러낸다. 자연의 무한한 깊이 앞에서 인간의 존재와 삶의 의미를 되묻는다.",
    instagram: "@limyoungsoo09",
    artworkCount: 11,
    medium: "painting"
  },
  {
    // DB에는 아직 없음 (2026-12-23, 2027 리뉴얼 공개 때 DB에도 등록할 것)
    id: "a13",
    slug: "se-hyun-yim",
    name: "Se Hyun Yim",
    name_ko: "임세현",
    bio: "Se Hyun Yim (b. 1973, Seoul) makes ceramic paintings, combining fired ceramic pieces with paint and other materials on wood. Flowers and houses, fish and birds, cups and bowls are scattered across the surface as fragments of ordinary days. Yim studied fine art and art history at Dongguk University and ceramic art engineering, majoring in glaze, at Myongji University, and has held 9 solo exhibitions and taken part in more than 50 group exhibitions.",
    bio_ko: "임세현(1973년생, 서울)은 나무 위에 도자기 조각과 여러 재료를 함께 써서 '도자 회화'를 만든다. 꽃과 집, 물고기와 새, 컵과 그릇이 평범한 하루의 조각처럼 화면에 흩어진다. 동국대학교에서 미술과 미술사를, 명지대학교 산업대학원에서 세라믹아트공학(유약 전공)을 공부했고, 개인전 9회, 단체전 50회 이상에 참여했다.",
    photo: "/artists/se-hyun-yim-v2.jpg",
    statement: "Ceramic Painting\n\nThe artist makes ceramic paintings, bringing ceramics together with a range of other materials.\n\nFlowers and houses, fish and birds, cups and bowls, and clouds: things and scenes that are always beside us yet easy to pass by are scattered across the surface. Each form seems to stand on its own, but as we live, countless people and things, landscapes and moments pass us by. Some moments carry a special meaning and are remembered for a long time, but most are so ordinary that they are soon forgotten. Daily life is woven from countless small moments and quiet memories. Familiar scenes and ordinary experiences gather to make the pattern of each life.\n\nThese ordinary moments are the subject of the work. The scenes we met every day, the things we passed without a thought, the small encounters and memories we shared pile up in the heart and become precious pieces of our lives. Holding the time that has passed, those pieces make who we are today and become the ground of hope for the days ahead.",
    statement_ko: "도자 회화\n\n작가는 도자기와 다양한 재료를 컬래버하여 도자 회화 작업을 하고 있습니다.\n\n작품은 꽃과 집, 물고기와 새, 컵과 그릇, 그리고 구름처럼 우리 곁에 늘 존재하지만 쉽게 지나치기 쉬운 사물과 풍경들을 화면에 흩어 놓았습니다. 각각의 형상은 독립된 존재로 보이지만 살아가는 동안 우리는 수많은 사람과 사물, 풍경과 시간이 스쳐 지나갑니다. 그 가운데 어떤 순간은 특별한 의미를 지닌 채 오래 기억되지만, 대부분의 순간은 너무 평범하여 쉽게 잊히곤 합니다. 일상은 수많은 작은 순간과 고요한 기억으로 짜여 있습니다. 익숙한 풍경과 평범한 경험들이 모여 저마다의 삶의 무늬를 만들어 갑니다.\n\n작업의 소재는 이런 평범한 순간들입니다. 매일 마주하던 풍경, 무심코 지나쳤던 사물, 함께 나눈 작은 만남과 기억들이 마음속에 차곡차곡 쌓여 우리의 삶을 이루는 소중한 조각이 됩니다. 그 조각들은 지나간 시간을 품은 채 오늘의 우리를 만들고 앞으로 나아갈 희망의 바탕이 되어줍니다.",
    instagram: "@sehyun25",
    artworkCount: 10,
    medium: "painting"
  },
];

export const artworks: Artwork[] = [
  {
    "id": "w101",
    "slug": "youngjaelee-citylandscape2",
    "title": "City Landscape",
    "title_ko": "City Landscape",
    "description": "Glass Fusing.",
    "description_ko": "유리 퓨징.",
    "price": 900,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w101.png"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Glass Fusing",
    "dimensions": "30 × 40 × 3.5 cm",
    "orientation": "portrait",
    "priceDisplay": "€900",
    "emotions": []
  },
  {
    "id": "w103",
    "slug": "youngjaelee-afternoon3",
    "title": "Afternoon",
    "title_ko": "Afternoon",
    "description": "Glass Casting.",
    "description_ko": "유리 주조.",
    "price": 350,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w103.png"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Glass Casting",
    "dimensions": "5.5 × 4.8 × 6 cm",
    "orientation": "landscape",
    "priceDisplay": "€350",
    "emotions": []
  },
  {
    "id": "w104",
    "title": "The Forbidden Fruit (Echoes of Desire 1)",
    "title_ko": "The Forbidden Fruit (Echoes of Desire 1)",
    "description": "Mixed Media on Canvas.",
    "description_ko": "캔버스에 혼합재료.",
    "price": 600,
    "currency": "EUR",
    "category": "painting",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w104.png"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Mixed Media on Canvas",
    "dimensions": "46 × 53 cm",
    "orientation": "portrait",
    "priceDisplay": "€600",
    "emotions": []
  },
  {
    "id": "w105",
    "title": "The Forbidden Fruit (Boundary of Void 1)",
    "title_ko": "The Forbidden Fruit (Boundary of Void 1)",
    "description": "Steel, Acetylene Welding.",
    "description_ko": "스틸, 아세틸렌 용접.",
    "price": 900,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w105.png"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Steel, Acetylene Welding",
    "dimensions": "25 × 25 × 5 cm",
    "orientation": "square",
    "priceDisplay": "€900",
    "emotions": []
  },
  {
    "id": "w106",
    "title": "The Forbidden Fruit (Boundary of Void 2)",
    "title_ko": "The Forbidden Fruit (Boundary of Void 2)",
    "description": "Steel, Acetylene Welding.",
    "description_ko": "스틸, 아세틸렌 용접.",
    "price": 900,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w106.png"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Steel, Acetylene Welding",
    "dimensions": "25 × 25 × 5 cm",
    "orientation": "square",
    "priceDisplay": "€900",
    "emotions": []
  },
  {
    "id": "w107",
    "title": "The Forbidden Fruit (Vortex of Desire)",
    "title_ko": "The Forbidden Fruit (Vortex of Desire)",
    "description": "Steel, Acetylene Welding.",
    "description_ko": "스틸, 아세틸렌 용접.",
    "price": 900,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w107.png"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Steel, Acetylene Welding",
    "dimensions": "25 × 25 × 5 cm",
    "orientation": "square",
    "priceDisplay": "€900",
    "emotions": []
  },
  {
    "id": "w108",
    "title": "The Forbidden Fruit (Echoes of Desire 2)",
    "title_ko": "The Forbidden Fruit (Echoes of Desire 2)",
    "description": "Mixed Media on Canvas.",
    "description_ko": "캔버스에 혼합재료.",
    "price": 170,
    "currency": "EUR",
    "category": "painting",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w108.png"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Mixed Media on Canvas",
    "dimensions": "22 × 22 cm",
    "orientation": "square",
    "priceDisplay": "€170",
    "emotions": []
  },
  {
    "id": "w100",
    "slug": "youngjaelee-citylandscape",
    "title": "City Landscape",
    "title_ko": "City Landscape",
    "description": "Glass Fusing.",
    "description_ko": "유리 퓨징.",
    "price": 900,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w100.png"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": true,
    "year": 2025,
    "medium": "Glass Fusing",
    "dimensions": "30 × 40 × 3.5 cm",
    "orientation": "portrait",
    "priceDisplay": "€900",
    "emotions": []
  },
  {
    "id": "w102",
    "slug": "youngjaelee-sunday",
    "title": "Sunday",
    "title_ko": "Sunday",
    "description": "Glass Casting.",
    "description_ko": "유리 주조.",
    "price": 350,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w102.png"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": true,
    "year": 2024,
    "medium": "Glass Casting",
    "dimensions": "11 × 3 × 7.5 cm",
    "orientation": "landscape",
    "priceDisplay": "€350",
    "emotions": []
  },
  {
    "id": "w82",
    "slug": "bettymoon-murmur",
    "title": "Mur Mur",
    "title_ko": "Mur Mur",
    "description": "Archival Pigment Print on Korean Traditional Paper (Hanji).",
    "description_ko": "나는 모든 사물에는 저마다의 에너지가 흐른다고 믿는다.\n사진을 찍기 전, 그 에너지와 조용히 교감하는 순간을 기다린다. 공기의 결이 바뀌고 빛이 스며드는 찰나, 비로소 대상과 연결된다.\n제주 오름에서 마주한 말도 그랬다. 말없이 건네온 따뜻한 눈빛은 마치 나 자신을 마주하는 듯했다.\n수없이 셔터를 누른 끝에 남는 것은, 서로의 무드가 하나가 되는 단 한 순간.\n사진은 나와 세계가 가장 자연스럽게 교감하는 순간을 기록하는 일이다.",
    "price": 1200,
    "currency": "EUR",
    "category": "photo",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w82.jpg"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2024,
    "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
    "dimensions": "80 × 54 cm",
    "orientation": "landscape",
    "priceDisplay": "€1,200",
    "emotions": []
  },
  {
    "id": "w83",
    "slug": "bettymoon-beyondtheframefaded",
    "title": "Beyond the Frame (Faded)",
    "title_ko": "Beyond the Frame (Faded)",
    "description": "Archival Pigment Print on Korean Traditional Paper (Hanji).",
    "description_ko": "한지에 아카이브 안료 프린트.",
    "price": 1200,
    "currency": "EUR",
    "category": "photo",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w83.png"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
    "dimensions": "80 × 54 cm",
    "orientation": "landscape",
    "priceDisplay": "€1,200",
    "emotions": []
  },
  {
    "id": "w84",
    "slug": "bettymoon-scenei",
    "title": "Scene I",
    "title_ko": "Scene I",
    "description": "Archival Pigment Print on Hahnemuhle Photo Rag Satin 310g Paper.",
    "description_ko": "하네뮬레 포토 라그 새틴지에 아카이브 안료 프린트.",
    "price": 900,
    "currency": "EUR",
    "category": "photo",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w84.png"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Archival Pigment Print on Hahnemuhle Photo Rag Satin 310g Paper",
    "dimensions": "40 × 29 cm",
    "orientation": "landscape",
    "priceDisplay": "€900",
    "emotions": []
  },
  {
    "id": "w85",
    "slug": "bettymoon-sceneii",
    "title": "Scene II",
    "title_ko": "Scene II",
    "description": "Archival Pigment Print on Hahnemuhle Photo Rag Satin 310g Paper.",
    "description_ko": "하네뮬레 포토 라그 새틴지에 아카이브 안료 프린트.",
    "price": 900,
    "currency": "EUR",
    "category": "photo",
    "images": [
      "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w85.png"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Archival Pigment Print on Hahnemuhle Photo Rag Satin 310g Paper",
    "dimensions": "40 × 40 cm",
    "orientation": "square",
    "priceDisplay": "€900",
    "emotions": []
  },
  {
    "id": "w27",
    "slug": "bettymoon-tableisready",
    "title": "Table is Ready",
    "title_ko": "Table is Ready",
    "description": "Archival Pigment Print on Creamish Paper.",
    "description_ko": "",
    "price": 1200,
    "currency": "EUR",
    "category": "photo",
    "images": [
      "/artworks/betty-moon/table-is-ready.jpg"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2020,
    "medium": "Archival Pigment Print on Creamish Paper",
    "dimensions": "80 × 47 cm",
    "orientation": "landscape",
    "priceDisplay": "€1,200",
    "emotions": [
      "intimacy",
      "warmth",
      "anticipation"
    ],
    "artistStatement": "Someone set this table with care, before anyone arrived. That act of preparation — for an unseen guest — is one of the most human things I know."
  },
  {
    "id": "w24",
    "slug": "bettymoon-arrival",
    "title": "Arrival",
    "title_ko": "Arrival",
    "description": "Archival Pigment Print on Korean Traditional Paper (Hanji).",
    "description_ko": "",
    "price": 1200,
    "currency": "EUR",
    "category": "photo",
    "images": [
      "/artworks/betty-moon/arrival.jpg"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
    "dimensions": "80 × 54 cm",
    "orientation": "landscape",
    "priceDisplay": "€1,200",
    "emotions": [
      "anticipation",
      "warmth",
      "threshold"
    ],
    "artistStatement": "A single light waited for me in the California desert. It felt like a welcome. This is what belonging looks like."
  },
  {
    "id": "w22",
    "slug": "bettymoon-returningtomyselfi",
    "title": "Returning to Myself I",
    "title_ko": "나 자신으로 돌아오며 I",
    "description": "Archival Pigment Print on Korean Traditional Paper (Hanji).",
    "description_ko": "한지에 아카이벌 피그먼트 프린트.",
    "price": 1200,
    "currency": "EUR",
    "category": "photo",
    "images": [
      "/artworks/betty-moon/returning-to-myself-i.jpg"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2024,
    "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
    "dimensions": "80 × 54 cm",
    "orientation": "landscape",
    "priceDisplay": "€1,200",
    "emotions": [
      "solitude",
      "renewal",
      "calm"
    ],
    "artistStatement": "The horse on the Jeju Oreum looked at me without judgment. In that eye contact, I found something I had been looking for."
  },
  {
    "id": "w46",
    "slug": "youngjaelee-afternoon2",
    "title": "afternoon",
    "title_ko": "afternoon",
    "description": "Glass casting sculpture.",
    "description_ko": "유리 주조 조각.",
    "price": 3200000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/youngjae-lee/afternoon-l.jpg"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 0,
    "isSold": true,
    "year": 2023,
    "medium": "Glass casting",
    "dimensions": "23 × 11.5 × 27 cm",
    "orientation": "landscape",
    "emotions": [
      "calm",
      "time",
      "light"
    ],
    "artistStatement": "The larger form holds more silence. Size changes the quality of stillness."
  },
  {
    "id": "w49",
    "slug": "youngjaelee-hope",
    "title": "hope",
    "title_ko": "hope",
    "description": "Glass casting sculpture.",
    "description_ko": "유리 주조 조각.",
    "price": 3200000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/youngjae-lee/hope-front.jpg",
      "/artworks/youngjae-lee/hope-back.jpg"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Glass casting",
    "dimensions": "26 × 15 × 7.5 cm",
    "orientation": "portrait",
    "emotions": [
      "hope",
      "luminous",
      "presence"
    ],
    "artistStatement": "Hope is not optimism — it is the decision to remain open. This form embodies that decision."
  },
  {
    "id": "w50",
    "title": "Interval Arch 2",
    "title_ko": "Interval Arch 2",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-arch-2.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Mixed media on canvas",
    "dimensions": "72.7 × 60.6 cm",
    "orientation": "portrait",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w51",
    "title": "Interval 21",
    "title_ko": "Interval 21",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-21.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2006,
    "medium": "Mixed media on canvas",
    "dimensions": "140 × 180 cm",
    "orientation": "portrait",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w52",
    "title": "Interval 208",
    "title_ko": "Interval 208",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-208.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2006,
    "medium": "Mixed media on canvas",
    "dimensions": "91 × 116.8 cm",
    "orientation": "portrait",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w53",
    "title": "Interval RE",
    "title_ko": "Interval RE",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-re.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2022,
    "medium": "Mixed media on canvas",
    "dimensions": "162.2 × 130.3 cm",
    "orientation": "landscape",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w54",
    "title": "Interval 501",
    "title_ko": "Interval 501",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-501.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2020,
    "medium": "Mixed media on canvas",
    "dimensions": "162.2 × 130.3 cm",
    "orientation": "landscape",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w55",
    "title": "Interval Step",
    "title_ko": "Interval Step",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-step.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2020,
    "medium": "Mixed media on canvas",
    "dimensions": "37.9 × 45.5 cm",
    "orientation": "landscape",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w56",
    "title": "Interval 18",
    "title_ko": "Interval 18",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-18.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Mixed media on canvas",
    "dimensions": "72.7 × 53 cm",
    "orientation": "landscape",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w57",
    "title": "Interval RE-s",
    "title_ko": "Interval RE-s",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-re-s.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2022,
    "medium": "Mixed media on canvas",
    "dimensions": "D. 40 cm",
    "orientation": "square",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w58",
    "title": "Interval 212",
    "title_ko": "Interval 212",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-212.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2015,
    "medium": "Mixed media on canvas",
    "dimensions": "55 × 55 cm",
    "orientation": "square",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w59",
    "title": "Interval 213",
    "title_ko": "Interval 213",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/interval-213.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2015,
    "medium": "Mixed media on canvas",
    "dimensions": "55 × 55 cm",
    "orientation": "square",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Interval"
  },
  {
    "id": "w60",
    "title": "Structure and Speed 03",
    "title_ko": "구조와 속력으로 03",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/gws-03-f100.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2005,
    "medium": "Mixed media on canvas",
    "dimensions": "162.2 × 130.3 cm",
    "orientation": "portrait",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Structure and Speed"
  },
  {
    "id": "w61",
    "title": "Structure and Speed 72.7×90",
    "title_ko": "구조와 속력으로 72.7×90",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/gws-72x90.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2012,
    "medium": "Mixed media on canvas",
    "dimensions": "72.7 × 90 cm",
    "orientation": "portrait",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Structure and Speed"
  },
  {
    "id": "w62",
    "title": "Structure and Speed 03 (Study)",
    "title_ko": "구조와 속력으로 03 (소품)",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/gws-03-f6.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2005,
    "medium": "Mixed media on canvas",
    "dimensions": "40.9 × 31.8 cm",
    "orientation": "portrait",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Structure and Speed"
  },
  {
    "id": "w63",
    "title": "Structure and Speed 02",
    "title_ko": "구조와 속력으로 02",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/gws-02.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2005,
    "medium": "Mixed media on canvas",
    "dimensions": "162.2 × 130.3 cm",
    "orientation": "landscape",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Structure and Speed"
  },
  {
    "id": "w64",
    "title": "Structure and Speed 55×45",
    "title_ko": "구조와 속력으로 55×45",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/gws-55x45.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2020,
    "medium": "Mixed media on canvas",
    "dimensions": "55 × 45 cm",
    "orientation": "landscape",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Structure and Speed"
  },
  {
    "id": "w65",
    "title": "Structure and Speed 07",
    "title_ko": "구조와 속력으로 07",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/jae-eun-jeong/gws-07.jpg"
    ],
    "artistId": "a7",
    "artistName": "Jae Eun Jeong",
    "stock": 1,
    "isSold": false,
    "year": 2005,
    "medium": "Mixed media on canvas",
    "dimensions": "162.2 × 130.3 cm",
    "orientation": "landscape",
    "priceDisplay": "문의",
    "emotions": [],
    "series": "Structure and Speed"
  },
  {
    "id": "w47",
    "slug": "youngjaelee-dawn",
    "title": "dawn",
    "title_ko": "dawn",
    "description": "Glass casting sculpture.",
    "description_ko": "유리 주조 조각.",
    "price": 1600,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "/artworks/youngjae-lee/dawn.jpg"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Glass Casting",
    "dimensions": "17 × 28 × 9 cm",
    "orientation": "landscape",
    "priceDisplay": "€1,600",
    "emotions": [
      "hope",
      "renewal",
      "transparency"
    ],
    "artistStatement": "Before anything is certain, there is this — light beginning to enter. Dawn is the most honest moment of any day."
  },
  {
    "id": "w73",
    "title": "Absence of Communication",
    "title_ko": "소통의 부재",
    "description": "",
    "description_ko": "",
    "price": 5000000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/absence-of-communication.jpg"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2015,
    "medium": "Steel, forging, welding",
    "dimensions": "Variable installation",
    "orientation": "landscape",
    "emotions": [],
    "fillFrame": true
  },
  {
    "id": "w48",
    "slug": "youngjaelee-dreams01",
    "title": "dreams 01",
    "title_ko": "dreams 01",
    "description": "Glass casting sculpture.",
    "description_ko": "유리 주조 조각.",
    "price": 1350,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "/artworks/youngjae-lee/dreams-01.jpg",
      "/artworks/youngjae-lee/dreams-01-detail.jpg"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": true,
    "year": 2025,
    "medium": "Glass Casting",
    "dimensions": "36 × 5 × 5.5 cm",
    "orientation": "landscape",
    "priceDisplay": "€1,350",
    "emotions": [
      "fragility",
      "stillness",
      "transparency"
    ],
    "artistStatement": "Dreams are shapeless. Casting them in glass is the attempt to hold what cannot be held."
  },
  {
    "id": "w78",
    "title": "The Forbidden Fruit",
    "title_ko": "금단의 열매",
    "description": "",
    "description_ko": "",
    "price": 2800,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/the-forbidden-fruit-19x18x22.png"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Steel, Forging, Acetylene Welding",
    "dimensions": "19 × 18 × 22 cm",
    "orientation": "landscape",
    "priceDisplay": "€2,800",
    "emotions": [],
    "fillFrame": true,
    "series": "The Forbidden Fruit"
  },
  {
    "id": "w79",
    "title": "The Forbidden Fruit (Red)",
    "title_ko": "금단의 열매 (레드)",
    "description": "",
    "description_ko": "",
    "price": 1000000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/the-forbidden-fruit-35x35x5-red.png"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": true,
    "year": 2026,
    "medium": "Steel, wood, acetylene welding",
    "dimensions": "35 × 35 × 5 cm",
    "orientation": "landscape",
    "emotions": [],
    "fillFrame": true,
    "series": "The Forbidden Fruit"
  },
  {
    "id": "w80",
    "title": "The Forbidden Fruit (Teal)",
    "title_ko": "금단의 열매 (틸)",
    "description": "",
    "description_ko": "",
    "price": 1000000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/the-forbidden-fruit-35x35x5-teal.png"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": true,
    "year": 2026,
    "medium": "Steel, wood, acetylene welding",
    "dimensions": "35 × 35 × 5 cm",
    "orientation": "landscape",
    "emotions": [],
    "fillFrame": true,
    "series": "The Forbidden Fruit"
  },
  {
    "id": "w25",
    "slug": "bettymoon-lightandshadow",
    "title": "Light and Shadow",
    "title_ko": "Light and Shadow",
    "description": "Archival Pigment Print on Hahnemuhle Photo Rag Satin 310g Paper.",
    "description_ko": "",
    "price": 3000000,
    "currency": "KRW",
    "category": "photo",
    "images": [
      "/artworks/betty-moon/light-and-shadow.jpg"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Archival Pigment Print on Hahnemuhle Photo Rag Satin 310g Paper",
    "dimensions": "150 × 100 cm",
    "orientation": "landscape",
    "emotions": [
      "contrast",
      "calm",
      "presence"
    ],
    "artistStatement": "I waited three hours for this light. It arrived for less than a minute. That minute is this photograph."
  },
  {
    "id": "w72",
    "title": "Extinction",
    "title_ko": "멸종",
    "description": "",
    "description_ko": "",
    "price": 10000000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/extinction.jpg"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2015,
    "medium": "Steel, forging, acetylene welding",
    "dimensions": "50 × 80 × 30 cm",
    "orientation": "landscape",
    "emotions": [],
    "fillFrame": true
  },
  {
    "id": "w74",
    "title": "The Forbidden Fruit",
    "title_ko": "금단의 열매",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/the-forbidden-fruit-48x65x80.jpg"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2014,
    "medium": "Steel, forging, acetylene welding",
    "dimensions": "48 × 65 × 80 cm",
    "orientation": "landscape",
    "priceDisplay": "문의",
    "emotions": [],
    "fillFrame": true,
    "series": "The Forbidden Fruit"
  },
  {
    "id": "w75",
    "title": "The Forbidden Fruit",
    "title_ko": "금단의 열매",
    "description": "",
    "description_ko": "",
    "price": 10000000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/the-forbidden-fruit-100x100x12.jpg"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2020,
    "medium": "Steel, acetylene welding",
    "dimensions": "100 × 100 × 12 cm",
    "orientation": "portrait",
    "emotions": [],
    "series": "The Forbidden Fruit"
  },
  {
    "id": "w76",
    "title": "The Forbidden Fruit",
    "title_ko": "금단의 열매",
    "description": "",
    "description_ko": "",
    "price": 5000000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/the-forbidden-fruit-20x25x34.jpg"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2020,
    "medium": "Steel, forging, acetylene welding",
    "dimensions": "20 × 25 × 34 cm",
    "orientation": "portrait",
    "emotions": [],
    "series": "The Forbidden Fruit"
  },
  {
    "id": "w77",
    "title": "The Forbidden Fruit",
    "title_ko": "금단의 열매",
    "description": "",
    "description_ko": "",
    "price": 5000000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/the-forbidden-fruit-25x25x34.jpg"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2022,
    "medium": "Steel, acetylene welding",
    "dimensions": "25 × 25 × 34 cm",
    "orientation": "portrait",
    "emotions": [],
    "series": "The Forbidden Fruit"
  },
  {
    "id": "w81",
    "title": "The Forbidden Fruit",
    "title_ko": "금단의 열매",
    "description": "",
    "description_ko": "",
    "price": 2800,
    "currency": "EUR",
    "category": "craft",
    "images": [
      "/artworks/byeong-gwan-seo/the-forbidden-fruit-40x14x37.png"
    ],
    "artistId": "a6",
    "artistName": "Byeong Gwan Seo",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Steel, Acetylene Welding",
    "dimensions": "40 × 14 × 37 cm",
    "orientation": "landscape",
    "priceDisplay": "€2,800",
    "emotions": [],
    "fillFrame": true,
    "series": "The Forbidden Fruit"
  },
  {
    "id": "w23",
    "slug": "bettymoon-mothernature",
    "title": "Mother Nature",
    "title_ko": "Mother Nature",
    "description": "Archival Pigment Print on Hahnemuhle Photo Rag Satin 310g Paper.",
    "description_ko": "",
    "price": 3000000,
    "currency": "KRW",
    "category": "photo",
    "images": [
      "/artworks/betty-moon/mother-nature.jpg"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Archival Pigment Print on Hahnemuhle Photo Rag Satin 310g Paper",
    "dimensions": "150 × 100 cm",
    "orientation": "landscape",
    "emotions": [
      "awe",
      "connection",
      "vastness"
    ],
    "artistStatement": "Nature doesn't perform for the camera. You have to become quiet enough that it forgets you're there."
  },
  {
    "id": "w26",
    "slug": "bettymoon-returningtomyselfii",
    "title": "Returning to Myself II",
    "title_ko": "Returning to Myself II",
    "description": "Archival Pigment Print on Korean Traditional Paper (Hanji).",
    "description_ko": "",
    "price": 2000000,
    "currency": "KRW",
    "category": "photo",
    "images": [
      "/artworks/betty-moon/returning-to-myself-ii.jpg"
    ],
    "artistId": "a1",
    "artistName": "Betty Moon",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
    "dimensions": "60 × 90 cm",
    "orientation": "portrait",
    "emotions": [
      "solitude",
      "stillness",
      "renewal"
    ],
    "artistStatement": "Returning to yourself is not a dramatic event. It happens quietly, the way dawn replaces night — without announcement."
  },
  {
    "id": "w42",
    "slug": "youngjaelee-dream02",
    "title": "Dream 02",
    "title_ko": "Dream 02",
    "description": "Glass casting sculpture. A slender form suspended between solid and light.",
    "description_ko": "유리 주조 조각. 고체와 빛 사이 어딘가에 정지된 가느다란 형태.",
    "price": 1800000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/youngjae-lee/dream-02-front.jpg",
      "/artworks/youngjae-lee/dream-02-back.jpg",
      "/artworks/youngjae-lee/dream-02-detail.jpg"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Glass casting",
    "dimensions": "36.5 × 8.5 × 6 cm",
    "orientation": "landscape",
    "emotions": [
      "stillness",
      "transparency",
      "fragility"
    ],
    "artistStatement": "Glass begins as molten chaos. What emerges is a question: what does a dream look like when it solidifies?"
  },
  {
    "id": "w43",
    "slug": "youngjaelee-dream04",
    "title": "Dream 04",
    "title_ko": "Dream 04",
    "description": "Glass casting sculpture.",
    "description_ko": "유리 주조 조각.",
    "price": 1800000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/youngjae-lee/dream-04.jpg",
      "/artworks/youngjae-lee/dream-04-top.jpg"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Glass casting",
    "dimensions": "37 × 6 × 6 cm",
    "orientation": "landscape",
    "emotions": [
      "stillness",
      "transparency",
      "time"
    ],
    "artistStatement": "Each piece carries the memory of fire — the heat that shaped it — now held in permanent transparency."
  },
  {
    "id": "w44",
    "slug": "youngjaelee-may12",
    "title": "May 12",
    "title_ko": "May 12",
    "description": "Glass casting sculpture.",
    "description_ko": "유리 주조 조각.",
    "price": 1200000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/youngjae-lee/may-12.jpg",
      "/artworks/youngjae-lee/may-12-detail.jpg"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 1,
    "isSold": false,
    "year": 2022,
    "medium": "Glass casting",
    "dimensions": "18 × 8 × 11 cm",
    "orientation": "landscape",
    "emotions": [
      "time",
      "memory",
      "stillness"
    ],
    "artistStatement": "A specific day. Glass holds it the way only objects can — without interpretation, without forgetting."
  },
  {
    "id": "w45",
    "slug": "youngjaelee-afternoon",
    "title": "afternoon",
    "title_ko": "afternoon",
    "description": "Glass casting sculpture.",
    "description_ko": "유리 주조 조각.",
    "price": 800000,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/youngjae-lee/afternoon-s.jpg"
    ],
    "artistId": "a8",
    "artistName": "Young Jae Lee",
    "stock": 0,
    "isSold": true,
    "year": 2023,
    "medium": "Glass casting",
    "dimensions": "13 × 18 × 6 cm",
    "orientation": "landscape",
    "emotions": [
      "calm",
      "time",
      "light"
    ],
    "artistStatement": "Afternoon light changes everything it touches. Glass holds that quality — the way things glow just before they fade."
  },
  {
    "id": "w201",
    "slug": "junghoonjung-dapodanji",
    "title": "다포단지",
    "title_ko": "다포단지",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/dapodanji.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2017,
    "medium": "Blown glass",
    "dimensions": "25 × 25 × 36 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w202",
    "slug": "junghoonjung-b2eungsi1",
    "title": "B2응시1",
    "title_ko": "B2응시1",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/b2-eungsi-1.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2018,
    "medium": "Blown glass",
    "dimensions": "73 × 73 × 20 cm",
    "orientation": "landscape",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w203",
    "slug": "junghoonjung-horaizon",
    "title": "Horaizon, Installation View",
    "title_ko": "Horaizon, Installation View",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/horaizon.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Blown glass",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w204",
    "slug": "junghoonjung-poison",
    "title": "Poison",
    "title_ko": "Poison",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/poison.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Blown glass",
    "dimensions": "15 × 15 × 56 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w205",
    "slug": "junghoonjung-k3cave",
    "title": "K3_Cave",
    "title_ko": "K3_Cave",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/k3-cave.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2024,
    "medium": "Glass",
    "dimensions": "23 × 23 × 43 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w206",
    "slug": "junghoonjung-teapot",
    "title": "Tea pot",
    "title_ko": "Tea pot",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/tea-pot.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Blown glass",
    "orientation": "landscape",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w207",
    "slug": "junghoonjung-chaho",
    "title": "차호",
    "title_ko": "차호",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/chaho-side.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2024,
    "medium": "Blown glass",
    "dimensions": "16 × 16 × 22 cm",
    "orientation": "landscape",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w208",
    "slug": "junghoonjung-kairos",
    "title": "Kairos",
    "title_ko": "Kairos",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/kairos-2026.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Glass, castable blown",
    "dimensions": "25 × 15 × 35 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w209",
    "slug": "junghoonjung-kairos251",
    "title": "Kairos 25-1",
    "title_ko": "Kairos 25-1",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/kairos-25-1.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Glass, stone",
    "dimensions": "31 × 15 × 61 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w210",
    "slug": "junghoonjung-kairos231",
    "title": "Kairos 23-1",
    "title_ko": "Kairos 23-1",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "craft",
    "images": [
      "/artworks/junghoon-jung/kairos-23-1.jpg"
    ],
    "artistId": "a10",
    "artistName": "Junghoon Jung",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Glass, aluminium",
    "dimensions": "29 × 20 × 36 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w211",
    "slug": "hoeyoonchoung-whenpeachblossomsbloom",
    "title": "When Peach Blossoms Bloom",
    "title_ko": "When Peach Blossoms Bloom",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/when-peach-blossoms-bloom.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Natural lacquer and mother-of-pearl on birch",
    "dimensions": "30 × 30 cm",
    "orientation": "square",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w212",
    "slug": "hoeyoonchoung-hangangbridgenurture",
    "title": "한강브릿지_양육의 계절",
    "title_ko": "한강브릿지_양육의 계절",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/hangang-bridge-nurture.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Lacquer and mother-of-pearl on birch (mogtae chilgi)",
    "dimensions": "90 × 60 cm",
    "orientation": "portrait",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w213",
    "slug": "hoeyoonchoung-willowsummersunset",
    "title": "버드나무 여름 석양",
    "title_ko": "버드나무 여름 석양",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/willow-summer-sunset.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Natural lacquer and mother-of-pearl on birch",
    "dimensions": "60 × 40 cm",
    "orientation": "portrait",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w214",
    "slug": "hoeyoonchoung-willowseries1",
    "title": "버드나무 시리즈 #1",
    "title_ko": "버드나무 시리즈 #1",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/willow-series-1.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Natural lacquer and mother-of-pearl on birch",
    "dimensions": "120 × 80 cm",
    "orientation": "portrait",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w215",
    "slug": "hoeyoonchoung-hangang6",
    "title": "한강 #6",
    "title_ko": "한강 #6",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/hangang-6.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Natural lacquer and mother-of-pearl on birch",
    "dimensions": "Ø 39.5 cm",
    "orientation": "square",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w216",
    "slug": "hoeyoonchoung-sunriseinmemory",
    "title": "Willow 1 – Sunrise in Memory",
    "title_ko": "Willow 1 – Sunrise in Memory",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/sunrise-in-memory.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Natural lacquer and mother-of-pearl on birch",
    "dimensions": "Ø 60 cm",
    "orientation": "square",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w217",
    "slug": "hoeyoonchoung-irisofmay",
    "title": "Willow – Iris of May",
    "title_ko": "Willow – Iris of May",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/iris-of-may.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Natural lacquer and mother-of-pearl on birch",
    "dimensions": "Ø 90 cm",
    "orientation": "square",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w218",
    "slug": "hoeyoonchoung-willow",
    "title": "버드나무",
    "title_ko": "버드나무",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/willow.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2020,
    "medium": "Natural lacquer and mother-of-pearl on birch",
    "dimensions": "100 × 100 cm",
    "orientation": "square",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w219",
    "slug": "hoeyoonchoung-willow5",
    "title": "버드나무 5",
    "title_ko": "버드나무 5",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/willow-5.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Natural lacquer and mother-of-pearl on birch",
    "dimensions": "100 × 100 cm",
    "orientation": "square",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w220",
    "slug": "hoeyoonchoung-willow4",
    "title": "버드나무 4",
    "title_ko": "버드나무 4",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/hoe-yoon-choung/willow-4.jpg"
    ],
    "artistId": "a11",
    "artistName": "Hoe Yoon Choung",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Natural lacquer and mother-of-pearl on birch",
    "dimensions": "100 × 100 cm",
    "orientation": "square",
    "notForSale": true,
    "emotions": []
  },
  {
    "id": "w221",
    "slug": "youngsoolim-identity",
    "title": "정체성",
    "title_ko": "정체성",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/identity.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2020,
    "medium": "Mixed media on canvas",
    "dimensions": "116.8 × 91 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w222",
    "slug": "youngsoolim-withinvanishedtime",
    "title": "사라진시간 속",
    "title_ko": "사라진시간 속",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/within-vanished-time.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Mixed media on canvas",
    "dimensions": "90.9 × 65.1 cm",
    "orientation": "landscape",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w223",
    "slug": "youngsoolim-loneliness",
    "title": "쓸쓸함",
    "title_ko": "쓸쓸함",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/loneliness.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Mixed media on canvas",
    "dimensions": "90.9 × 72.7 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w224",
    "slug": "youngsoolim-innertension",
    "title": "내면의 긴장",
    "title_ko": "내면의 긴장",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/inner-tension.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2024,
    "medium": "Mixed media on canvas",
    "dimensions": "24 × 18 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w225",
    "slug": "youngsoolim-energy",
    "title": "에너지",
    "title_ko": "에너지",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/energy.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2024,
    "medium": "Mixed media on canvas",
    "dimensions": "24 × 18 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w226",
    "slug": "youngsoolim-humanbird",
    "title": "인간새",
    "title_ko": "인간새",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/human-bird.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Mixed media on canvas",
    "dimensions": "72.7 × 60.6 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w227",
    "slug": "youngsoolim-tracesofexistence",
    "title": "존재의 흔적",
    "title_ko": "존재의 흔적",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/traces-of-existence.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Mixed media on canvas",
    "dimensions": "116.8 × 91 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w228",
    "slug": "youngsoolim-eraser",
    "title": "지우개",
    "title_ko": "지우개",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/eraser.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Mixed media on canvas",
    "dimensions": "72.7 × 60.6 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w229",
    "slug": "youngsoolim-jirisan3",
    "title": "지리산3",
    "title_ko": "지리산3",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/jirisan-3.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Mixed media on canvas",
    "dimensions": "90.9 × 65.1 cm",
    "orientation": "landscape",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w230",
    "slug": "youngsoolim-jirisan2",
    "title": "지리산2",
    "title_ko": "지리산2",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/jirisan-2.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Mixed media on canvas",
    "dimensions": "90.9 × 72.7 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w231",
    "slug": "youngsoolim-jirisan1",
    "title": "지리산1",
    "title_ko": "지리산1",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/young-soo-lim/jirisan-1.jpg"
    ],
    "artistId": "a12",
    "artistName": "Young Soo Lim",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Mixed media on canvas",
    "dimensions": "116.8 × 91 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w232",
    "slug": "sehyunyim-harmony",
    "title": "HARMONY",
    "title_ko": "HARMONY",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/harmony.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": false,
    "year": 2023,
    "medium": "Ceramic, acrylic on wood",
    "dimensions": "72.7 × 60.6 cm",
    "orientation": "landscape",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w233",
    "slug": "sehyunyim-objectsandspace",
    "title": "사물과 공간",
    "title_ko": "사물과 공간",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/objects-and-space.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Ceramic, composite material on wood",
    "dimensions": "162.2 × 130.3 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w234",
    "slug": "sehyunyim-visualplay1",
    "title": "시각놀이 1",
    "title_ko": "시각놀이 1",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/visual-play-1.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": false,
    "year": 2025,
    "medium": "Ceramic, acrylic on wood",
    "dimensions": "91 × 116.8 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w235",
    "slug": "sehyunyim-cabinet5",
    "title": "장식장 Ⅴ",
    "title_ko": "장식장 Ⅴ",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/cabinet-5.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": true,
    "year": 2025,
    "medium": "Ceramic, composite material on wood",
    "dimensions": "65 × 72.7 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w236",
    "slug": "sehyunyim-spaceofmemory",
    "title": "기억의 공간",
    "title_ko": "기억의 공간",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/space-of-memory.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Ceramic, acrylic on wood",
    "dimensions": "31.8 × 40.9 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w237",
    "slug": "sehyunyim-cabinet",
    "title": "장식장",
    "title_ko": "장식장",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/cabinet.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": true,
    "year": 2026,
    "medium": "Ceramic, acrylic on wood",
    "dimensions": "45.5 × 53 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w238",
    "slug": "sehyunyim-landscapewithstilllife1",
    "title": "정물이 있는 풍경 1",
    "title_ko": "정물이 있는 풍경 1",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/landscape-with-still-life-1.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": true,
    "year": 2026,
    "medium": "Ceramic, acrylic on wood",
    "dimensions": "45.5 × 53 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w239",
    "slug": "sehyunyim-wherehappinessstays",
    "title": "행복이 머무는 자리",
    "title_ko": "행복이 머무는 자리",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/where-happiness-stays.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Ceramic, acrylic on wood",
    "dimensions": "53 × 65 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w240",
    "slug": "sehyunyim-flutterandhope",
    "title": "설렘, 희망",
    "title_ko": "설렘, 희망",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/flutter-and-hope.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": false,
    "year": 2026,
    "medium": "Ceramic, acrylic on wood",
    "dimensions": "50 × 60.6 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
  {
    "id": "w241",
    "slug": "sehyunyim-oneendonebeginning",
    "title": "하나의 끝, 하나의 시작",
    "title_ko": "하나의 끝, 하나의 시작",
    "description": "",
    "description_ko": "",
    "price": 0,
    "currency": "KRW",
    "category": "painting",
    "images": [
      "/artworks/se-hyun-yim/one-end-one-beginning.jpg"
    ],
    "artistId": "a13",
    "artistName": "Se Hyun Yim",
    "stock": 1,
    "isSold": true,
    "year": 2026,
    "medium": "Ceramic, oil pastel on wood",
    "dimensions": "72.7 × 90.9 cm",
    "orientation": "portrait",
    "priceDisplay": "비공개",
    "emotions": []
  },
];

export type ArtistVideo = {
  id: string;
  artistId: string;
  artistSlug: string;
  artistName: string;
  title: string;
  duration?: string;
  url: string;         // YouTube watch URL
  uploadDate?: string; // 유튜브 업로드일 (YYYY-MM-DD) — 검색엔진용 영상 정보에 필수
  thumbnail?: string;  // 비유튜브 영상용 수동 오버라이드
  noEmbed?: boolean;   // true면 임베드 대신 YouTube 새 탭으로 열기
};

export const artistVideos: ArtistVideo[] = [
  {
    id: "v6",
    artistId: "a6",
    artistSlug: "byeong-gwan-seo",
    artistName: "Byeong Gwan Seo",
    title: "BYEONG GWAN SEO IRON SCULPTOR",
    url: "https://www.youtube.com/watch?v=uKPer7-AmKI",
    uploadDate: "2026-08-26",
    thumbnail: "https://img.youtube.com/vi/uKPer7-AmKI/maxresdefault.jpg",
  },
  {
    id: "v7",
    artistId: "a1",
    artistSlug: "betty-moon",
    artistName: "Betty Moon",
    title: "BETTY MOON FINE ART PHOTOGRAPHER",
    url: "https://www.youtube.com/watch?v=lZQNhFRw6Yk",
    uploadDate: "2026-08-17",
    thumbnail: "https://img.youtube.com/vi/lZQNhFRw6Yk/maxresdefault.jpg",
  },
  {
    id: "v2",
    artistId: "a8",
    artistSlug: "young-jae-lee",
    artistName: "Young Jae Lee",
    title: "Young Jae Lee — Glass Artist",
    url: "https://www.youtube.com/watch?v=UGtihz4GmWQ",
    uploadDate: "2026-09-05",
    thumbnail: "https://img.youtube.com/vi/UGtihz4GmWQ/maxresdefault.jpg",
  },
  {
    id: "v8",
    artistId: "a10",
    artistSlug: "junghoon-jung",
    artistName: "Junghoon Jung",
    title: "JUNG HOON JUNG GLASS ARTIST",
    url: "https://www.youtube.com/watch?v=Qo9Wi5HBpiw",
    thumbnail: "https://img.youtube.com/vi/Qo9Wi5HBpiw/maxresdefault.jpg",
  },
  {
    id: "v1",
    artistId: "a1",
    artistSlug: "betty-moon",
    artistName: "Betty Moon",
    title: "Mother Nature Exhibition",
    duration: "4:32",
    url: "https://www.youtube.com/watch?v=D83nSLLX00o",
    uploadDate: "2024-08-19",
  },
];

export type ArtFair = {
  id: string;
  slug?: string; // 상세 URL용 (/art-fair/{slug}), 없으면 id 사용
  name: string;
  venue: string;
  location: string;
  boothNumber?: string;
  artists: string[];
  previewDate?: string;
  startDate: string;
  endDate: string;
  status: "current" | "upcoming" | "past";
  coverImage: string;
  bannerImage?: string; // 메인 화면 아트페어 하이라이트용 가로 배너 (없으면 coverImage)
  description?: string;
  artworkIds?: string[];
};

export const artFairs: ArtFair[] = [
  {
    id: "f10",
    slug: "art-karlsruhe-2027",
    name: "art KARLSRUHE 2027",
    venue: "Messe Karlsruhe",
    location: "Karlsruhe, Germany",
    artists: [],
    startDate: "2027-02-18",
    endDate: "2027-02-21",
    status: "upcoming",
    coverImage: "/art-fairs/art-karlsruhe-2027/poster.png",
    bannerImage: "/art-fairs/art-karlsruhe-2027/banner-v2.png",
  },
  {
    id: "f9",
    slug: "positions-berlin-2026",
    name: "Positions Berlin Art Fair 2026",
    venue: "Flughafen Tempelhof, Hangar 5–6",
    location: "Berlin, Germany",
    artists: ["Betty Moon", "Uiyeong Park", "Harin J", "Sung Eun Park", "Young Jae Lee", "Byeong Gwan Seo", "Ha Jeong Lim"],
    startDate: "2026-09-10",
    endDate: "2026-09-13",
    status: "past",
    coverImage: "/art-fairs/positions-berlin-2026/cover.jpg",
    description: "FOEM presents works by Betty Moon, Uiyeong Park, Harin J, Sung Eun Park, Young Jae Lee, Byeong Gwan Seo, and Ha Jeong Lim at Positions Berlin Art Fair 2026 — one of Europe's leading platforms for contemporary art.",
    boothNumber: "A31",
    artworkIds: ["w27","w24","w47","w48","w78","w81","w82","w83","w84","w85","w100","w101","w102","w103","w104","w105","w106","w107","w108"],
  },
  {
    id: "f5",
    slug: "affordable-art-fair-hong-kong-2026",
    name: "Affordable Art Fair Hong Kong 2026",
    venue: "Hong Kong Convention & Exhibition Centre",
    location: "Hong Kong",
    artists: ["Sung Eun Park"],
    previewDate: "2026-05-14",
    startDate: "2026-05-15",
    endDate: "2026-05-18",
    status: "past",
    coverImage: "/art-fairs/hong-kong-2026/affordable-art-fair.jpg",
    description: "Sung Eun Park presents works at the Affordable Art Fair Hong Kong 2026. VIP Preview May 14 (1pm–9:30pm) · May 15 (12pm–8:30pm) · May 16–17 (10am–8:30pm) · May 18 (10am–7pm).",
    artworkIds: [],
  },
  {
    id: "f7",
    slug: "bank-art-fair-2026-spring",
    name: "BANK Art Fair 2026 Spring",
    venue: "SETEC",
    location: "Seoul, Korea",
    artists: ["Sung Eun Park", "Young Jae Lee", "Insue Kim"],
    previewDate: "2026-04-30",
    startDate: "2026-04-30",
    endDate: "2026-05-03",
    status: "past",
    coverImage: "/art-fairs/bank-art-fair-2026-spring/bank-art-fair-2026.jpg",
  },
  {
    id: "f4",
    slug: "artankara-2026",
    name: "ARTANKARA 2026",
    venue: "ATO Congresium",
    location: "Ankara, Turkey",
    artists: ["Betty Moon", "Uiyeong Park", "Harin J"],
    previewDate: "2026-03-24",
    startDate: "2026-03-25",
    endDate: "2026-03-29",
    status: "past",
    coverImage: "/art-fairs/artankara-2026/cover.jpg",
    description: "FOEM participated in ARTANKARA 2026, presenting works by Betty Moon, Uiyeong Park, and Harin J at Turkey's leading contemporary art fair.",
    artworkIds: ["w22","w26","w27"],
  },
  {
    id: "f8",
    slug: "seoul-art-show-2025",
    name: "Seoul Art Show 2025",
    venue: "COEX",
    location: "Seoul, Korea",
    artists: ["Seong Eun Park"],
    previewDate: "2025-12-24",
    startDate: "2025-12-24",
    endDate: "2025-12-28",
    status: "past",
    coverImage: "/art-fairs/seoul-art-show-2025/seoul-art-show-2025.jpg",
  },
  {
    id: "f6",
    slug: "aqua-art-miami-2025",
    name: "AQUA Art Miami 2025",
    venue: "Aqua Hotel",
    location: "Miami Beach, FL",
    artists: ["Uiyeong Park"],
    startDate: "2025-12-03",
    endDate: "2025-12-07",
    status: "past",
    coverImage: "/art-fairs/aqua-art-miami-2025/aqua-art-miami-2025.jpg",
  },
];

export type Exhibition = {
  id: string;
  slug?: string; // URL용 (until-now-from-here-2026). 없으면 id로 접근
  title: string;
  titleEn?: string;
  subtitleKo?: string;
  artists: string[];
  venue?: string;
  location: string;
  startDate: string;
  endDate: string;
  status: "current" | "upcoming" | "past";
  coverImage: string;
  heroImage?: string;
  description?: string;
  descriptionKo?: string;
  videoUrl?: string;
  orientation?: 'portrait' | 'landscape' | 'square';
  photos?: Array<{
    src: string;
    caption?: string;
    captionKo?: string;
    orientation?: 'portrait' | 'landscape' | 'square';
  }>;
  // 출품작 목록 (작가별) — 전시 상세 페이지에만 표시, 샵과 무관
  works?: ExhibitionWorkGroup[];
};

export type ExhibitionWorkGroup = {
  artist: string;
  artistKo?: string;
  artistSlug?: string; // 작가 프로필이 있으면 링크
  items: Array<{
    title: string;
    medium?: string;
    dimensions?: string;
    year?: string;
    image?: string;
  }>;
};

export const exhibitions: Exhibition[] = [
  {
    id: "e12",
    slug: "until-now-from-here-2026",
    title: "UNTIL NOW, FROM HERE",
    titleEn: "FOEM GROUP EXHIBITION 2026",
    subtitleKo: "함께해서 고마웠던 한 해",
    artists: [
      "Betty Moon (베티문)",
      "Young Jae Lee (이영재)",
      "Byeong Gwan Seo (서병관)",
      "Ha Jeong Lim (임하정)",
      "Jae Eun Jeong (정재은)",
      "Youngbeen Kwon (권영빈)",
      "Hyejin Kim (김혜진)",
    ],
    location: "",
    startDate: "2026-12-09",
    endDate: "2026-12-14",
    status: "past",
    coverImage: "/exhibitions/until-now-from-here-2026/poster-v2.png",
    heroImage: "/exhibitions/until-now-from-here-2026/hero.jpg",
    works: [
      {
        "artist": "Betty Moon",
        "artistKo": "베티문",
        "artistSlug": "betty-moon",
        "items": [
          {
            "title": "Beyond the frame_stilled",
            "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
            "dimensions": "120 × 80 cm",
            "year": "2023",
            "image": "/exhibitions/until-now-from-here-2026/works/betty-moon-01.jpg"
          },
          {
            "title": "Central park",
            "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
            "dimensions": "100 × 56.4 cm",
            "year": "2021",
            "image": "/exhibitions/until-now-from-here-2026/works/betty-moon-02.jpg"
          },
          {
            "title": "Beyond the frame_imprint",
            "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
            "dimensions": "90 × 60 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/betty-moon-03.jpg"
          },
          {
            "title": "Beyond the frame_composed",
            "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
            "dimensions": "90 × 60 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/betty-moon-04.jpg"
          },
          {
            "title": "Beyond the frame_faded",
            "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
            "dimensions": "90 × 60 cm",
            "year": "2023",
            "image": "/exhibitions/until-now-from-here-2026/works/betty-moon-05.jpg"
          },
          {
            "title": "mur mur",
            "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
            "dimensions": "60 × 40 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/betty-moon-06.jpg"
          },
          {
            "title": "아름다운 것은 관심을 구하지 않는다",
            "medium": "Archival Pigment Print on Korean Traditional Paper (Hanji)",
            "dimensions": "30 × 42 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/betty-moon-07.jpg"
          }
        ]
      },
      {
        "artist": "Young Jae Lee",
        "artistKo": "이영재",
        "artistSlug": "young-jae-lee",
        "items": [
          {
            "title": "여행-01",
            "medium": "Pigment print on paper",
            "dimensions": "80 × 60 cm",
            "year": "2019",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-01.jpg"
          },
          {
            "title": "여행-02",
            "medium": "Pigment print on paper",
            "dimensions": "60 × 80 cm",
            "year": "2019",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-02.jpg"
          },
          {
            "title": "여행-03",
            "medium": "Pigment print on paper",
            "dimensions": "60 × 80 cm",
            "year": "2019",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-03.jpg"
          },
          {
            "title": "Hope",
            "medium": "Glass casting",
            "dimensions": "26 × 15 × 7.5 cm",
            "year": "2023",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-04.jpg"
          },
          {
            "title": "Dream-05",
            "medium": "Glass casting",
            "dimensions": "36 × 5.5 × 7 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-05.jpg"
          },
          {
            "title": "Dawn",
            "medium": "Glass casting",
            "dimensions": "17 × 28 × 9 cm",
            "year": "2023",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-06.jpg"
          },
          {
            "title": "Window",
            "medium": "Glass casting",
            "dimensions": "9 × 11 × 8 cm (ed. 1/3)",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-07.jpg"
          },
          {
            "title": "도시풍경",
            "medium": "Glass fusing",
            "dimensions": "30 × 40 × 3.5 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-08.jpg"
          },
          {
            "title": "도시풍경",
            "medium": "Glass fusing",
            "dimensions": "30 × 40 × 3.5 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-09.jpg"
          },
          {
            "title": "도시풍경",
            "medium": "Glass fusing",
            "dimensions": "30 × 40 × 3.5 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-10.jpg"
          },
          {
            "title": "도시풍경",
            "medium": "Glass fusing",
            "dimensions": "15 × 20 × 3.5 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-11.jpg"
          },
          {
            "title": "도시풍경",
            "medium": "Glass fusing",
            "dimensions": "15 × 20 × 3.5 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-12.jpg"
          },
          {
            "title": "도시풍경",
            "medium": "Glass fusing",
            "dimensions": "15 × 20 × 3.5 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/young-jae-lee-13.jpg"
          }
        ]
      },
      {
        "artist": "Byeong Gwan Seo",
        "artistKo": "서병관",
        "artistSlug": "byeong-gwan-seo",
        "items": [
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, Acetylene welding",
            "dimensions": "100 × 100 × 12 cm",
            "year": "2022",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-01.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, Acetylene welding",
            "dimensions": "90 × 90 × 15 cm",
            "year": "2020",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-02.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, wood, Acetylene welding",
            "dimensions": "45 × 41 × 7 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-03.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, forging, Acetylene welding",
            "dimensions": "20 × 25 × 34 cm",
            "year": "2022",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-04.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, Acetylene welding",
            "dimensions": "25 × 25 × 34 cm",
            "year": "2022",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-05.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, forging, Acetylene welding",
            "dimensions": "18 × 18 × 20 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-06.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, Acetylene welding",
            "dimensions": "27 × 27 × 6 cm",
            "year": "2023",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-07.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, Acetylene welding",
            "dimensions": "27 × 27 × 6 cm",
            "year": "2023",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-08.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, forging, Acetylene welding",
            "dimensions": "55 × 55 × 9 cm",
            "year": "2023",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-09.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, Acetylene welding",
            "dimensions": "25 × 25 × 5 cm",
            "year": "2024",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-10.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, Acetylene welding",
            "dimensions": "25 × 25 × 5 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-11.jpg"
          },
          {
            "title": "The Forbidden Fruit",
            "medium": "Steel, Acetylene welding",
            "dimensions": "25 × 25 × 5 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/byeong-gwan-seo-12.jpg"
          }
        ]
      },
      {
        "artist": "Ha Jeong Lim",
        "artistKo": "임하정",
        "items": [
          {
            "title": "點心_Engrave on one's heart",
            "medium": "Glass, steel",
            "dimensions": "30 × 30 × 20 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/ha-jeong-lim-01.jpg"
          },
          {
            "title": "點心_Engrave on one's heart",
            "medium": "Glass, steel",
            "dimensions": "30 × 30 × 20 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/ha-jeong-lim-02.jpg"
          },
          {
            "title": "Positive",
            "medium": "Glass, steel",
            "dimensions": "30 × 30 × 20 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/ha-jeong-lim-03.jpg"
          },
          {
            "title": "Positive",
            "medium": "Glass, steel",
            "dimensions": "30 × 30 × 20 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/ha-jeong-lim-04.jpg"
          },
          {
            "title": "Positive",
            "medium": "Glass, steel",
            "dimensions": "30 × 30 × 20 cm",
            "year": "2026"
          }
        ]
      },
      {
        "artist": "Jae Eun Jeong",
        "artistKo": "정재은",
        "artistSlug": "jae-eun-jeong",
        "items": [
          {
            "title": "Interval_Kaleidoscope_gray",
            "medium": "Mixed media on canvas",
            "dimensions": "72.7 × 60.6 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-01.jpg"
          },
          {
            "title": "Interval_Kaleidoscope_pink",
            "medium": "Mixed media on canvas",
            "dimensions": "97 × 162.2 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-02.jpg"
          },
          {
            "title": "Interval 1-1",
            "medium": "Mixed media on canvas",
            "dimensions": "90 × 72 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-03.jpg"
          },
          {
            "title": "Interval 212",
            "medium": "Mixed media on canvas",
            "dimensions": "55 × 55 cm",
            "year": "2015",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-04.jpg"
          },
          {
            "title": "Interval 213",
            "medium": "Mixed media on canvas",
            "dimensions": "55 × 55 cm",
            "year": "2015",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-05.jpg"
          },
          {
            "title": "Interval 1-2",
            "medium": "Mixed media on canvas",
            "dimensions": "Circle 60 cm",
            "year": "2024",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-06.jpg"
          },
          {
            "title": "Interval 202",
            "medium": "Mixed media on canvas",
            "dimensions": "31.8 × 40.9 cm",
            "year": "2018",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-07.jpg"
          },
          {
            "title": "Interval re-2",
            "medium": "Mixed media on canvas",
            "dimensions": "D 40 cm",
            "year": "2024",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-08.jpg"
          },
          {
            "title": "Interval 203",
            "medium": "Mixed media on canvas",
            "dimensions": "D 50 cm",
            "year": "2024",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-09.jpg"
          },
          {
            "title": "Interval 19",
            "medium": "Mixed media on canvas",
            "dimensions": "72.7 × 50 cm",
            "year": "2018",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-10.jpg"
          },
          {
            "title": "Interval line",
            "medium": "Mixed media on canvas",
            "dimensions": "45.5 × 53 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-11.jpg"
          },
          {
            "title": "Kaleidoscope_Jaeeun Jeong",
            "medium": "Single-channel video",
            "dimensions": "3 min 40 sec",
            "image": "/exhibitions/until-now-from-here-2026/works/jae-eun-jeong-12.jpg"
          }
        ]
      },
      {
        "artist": "Youngbeen Kwon",
        "artistKo": "권영빈",
        "items": [
          {
            "title": "찰나의 밀도",
            "medium": "Oil and acrylic on canvas",
            "dimensions": "130.3 × 324.4 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/youngbeen-kwon-01.jpg"
          },
          {
            "title": "Burst forth",
            "medium": "Acrylic on canvas",
            "dimensions": "90.9 × 60.6 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/youngbeen-kwon-02.jpg"
          },
          {
            "title": "Burst forth",
            "medium": "Acrylic on canvas",
            "dimensions": "90.9 × 60.6 cm",
            "year": "2026",
            "image": "/exhibitions/until-now-from-here-2026/works/youngbeen-kwon-03.jpg"
          },
          {
            "title": "Eruption",
            "medium": "Oil on canvas",
            "dimensions": "90.9 × 60.6 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/youngbeen-kwon-04.jpg"
          },
          {
            "title": "너이기도 했다가",
            "medium": "Oil on canvas",
            "dimensions": "33.4 × 53 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/youngbeen-kwon-05.jpg"
          },
          {
            "title": "Inchoate",
            "medium": "Charcoal on canvas",
            "dimensions": "45.5 × 33.4 cm",
            "year": "2025",
            "image": "/exhibitions/until-now-from-here-2026/works/youngbeen-kwon-06.jpg"
          }
        ]
      },
      {
        "artist": "Hyejin Kim",
        "artistKo": "김혜진",
        "items": [
          {
            "title": "자개장",
            "medium": "Acrylic on canvas",
            "dimensions": "38 × 45.5 cm",
            "year": "2020",
            "image": "/exhibitions/until-now-from-here-2026/works/hyejin-kim-01.jpg"
          },
          {
            "title": "어머니들과 나",
            "medium": "Acrylic on canvas",
            "dimensions": "38 × 76 cm",
            "year": "2020",
            "image": "/exhibitions/until-now-from-here-2026/works/hyejin-kim-02.jpg"
          }
        ]
      }
    ],
    description: "# FOEM 2026: Until Now, From Here\n함께해서 고마웠던 한 해\n\nFOEM, Field of Emotions. '필드'에는 여러 겹의 뜻이 있습니다. 감정이 펼쳐지는 무대, 감정을 새롭게 바라보는 시야, 저마다 다른 분야. FOEM은 그 의미들이 겹치는 자리입니다.\n\n빛이 내려앉은 인화지, 겹겹이 쌓인 물감, 녹았다 굳은 유리, 차갑고 무거운 철. 물성은 다르지만, 올해 작가들이 만든 것은 결국 하나의 무대였습니다. 빛이 머문 순간, 굳어 버린 시간, 비어 있는 자리가 작품이 되었습니다.\n\n2026년, 작품들은 서울에서 베를린까지 새로운 관객을 만났습니다. POSITIONS Berlin에서 작품 앞에 오래 머물던 관객들은 우리가 이 일을 하는 이유를 다시 일깨워 주었습니다.\n\n베티문은 사물과 교감하는 고요한 순간을 사진에 담고, 이영재는 유리를 통과하는 빛으로 지나가는 시간이 잠시 머무는 자리를 만듭니다. 임하정은 색유리를 녹여 겹치는 퓨징 기법으로 빛이 스며드는 작품을 만들고, 서병관은 불꽃으로 속을 비운 철의 선악과로 욕망과 공허, 그리고 서로를 지탱하며 이루는 회복을 이야기합니다. 정재은은 선과 색면, 건축적 이미지를 겹쳐 보이지 않는 기억과 보이는 형태 사이의 '간격(Interval)'을 펼칩니다. 서로 다른 길을 걸어온 작품들이 같은 무대 위에서 만납니다.\n\n이번 전시는 한 해를 닫고 새로운 시작을 여는 자리입니다. 'Until Now'는 함께 걸어온 시간을, 'From Here'는 여기서 다시 시작될 시간을 말합니다. 이번에 함께한 권영빈, 김혜진 작가는 FOEM이 2027년 새로운 작가들과 열어 갈 다음 장을 미리 보여 줍니다.\n\n마음을 다해 준 작가들과 작품을 아껴 주신 컬렉터, 관객 여러분께 감사드립니다. 올 한 해, 정말 수고 많으셨습니다.\n\n— FOEM\n\n참여 작가  베티문, 이영재, 임하정, 서병관, 정재은, 권영빈, 김혜진",
    orientation: "portrait",
  },
  {
    id: "e10",
    slug: "betty-moon-beyond-the-frame-2026",
    title: 'bettymoon photographs "beyond the frame"',
    artists: ["Betty Moon"],
    location: "Seoul, Korea",
    startDate: "2026-06-08",
    endDate: "2026-06-18",
    status: "past",
    coverImage: "/exhibitions/beyond-the-frame-2026/beyond-the-frame.jpg",
    orientation: "portrait",
  },
  {
    id: "e11",
    slug: "painting-with-light-2026",
    title: "빛, 그림을 그리다",
    titleEn: "Painting with Light",
    artists: ["Betty Moon", "Ha Jeong Lim"],
    venue: "수원시립만석미술관 2층, 3전시장",
    location: "수원, 한국",
    startDate: "2026-05-26",
    endDate: "2026-05-31",
    status: "past",
    coverImage: "/exhibitions/bit-geurim-2026/poster.png",
    orientation: "portrait",
    description: "The light that illuminates the world\nis reborn at the fingertips of two artists.\n\nPhotography that captures a fleeting moment of light\nand holds it forever within a frame,\nand glass that transmits light itself,\ncreating brilliant variations.\n\nThe record of light projected through a camera lens\nand the transparent breath earned by glass enduring intense heat —\ntheir harmony stains the gallery walls and floor\ninto one vast canvas.\n\nIn this place where flat and three-dimensional,\nfrozen moments and moving shadows intersect,\nwe invite you to discover your own light.\n\nWhere a fleeting gaze meets lustrous texture —\ntoday, they paint a picture with light.",
    descriptionKo: "세상을 비추는 빛이\n두 예술가의 손끝에서 다시 태어납니다.\n\n찰나의 빛을 붙잡아 프레임 속에\n영원히 가둔 사진,\n그리고 스스로 빛을 투과하며\n찬란한 변주를 만들어내는 유리.\n\n카메라 렌즈를 통해 투영된 빛의 기록과\n뜨거운 열기를 견디며 투명한 숨결을 얻은 유리의 조화는\n전시장 벽면과 바닥을\n하나의 거대한 캔버스로 물들입니다.\n\n평면과 입체,\n정지된 순간과 움직이는 그림자가 교차하는 이곳에서\n당신만의 빛을 발견하는 시간을 가져보시길 바랍니다.\n\n찰나의 시선과 영롱한 질감이 만나,\n오늘 우리 앞에 빛으로 그림을 그립니다.",
    photos: [
      {
        src: "/exhibitions/bit-geurim-2026/betty-main-artwork.jpeg",
        orientation: "landscape",
      },
      {
        src: "/exhibitions/bit-geurim-2026/betty-photo.jpeg",
        orientation: "landscape",
        caption: "Installation view, Betty Moon. Moments where light paused and held still.",
        captionKo: "Betty Moon 섹션 전시 전경. 빛이 머문 순간의 기록들이 흰 벽 위에 나란히 걸렸다.",
      },
      {
        src: "/exhibitions/bit-geurim-2026/betty-photo.2.jpeg",
        orientation: "landscape",
        caption: "Where the two artists' worlds meet — Betty Moon's photographs and Ha Jeong Lim's glass in dialogue.",
        captionKo: "두 작가의 공간이 교차하는 지점. 사진 너머로 Ha Jeong Lim의 유리 작품이 공간을 투명하게 가로지른다.",
      },
      {
        src: "/exhibitions/bit-geurim-2026/lim-main-artwork.jpeg",
        orientation: "landscape",
      },
      {
        src: "/exhibitions/bit-geurim-2026/lim-glass-photo.jpeg",
        orientation: "landscape",
        caption: "Installation view, Ha Jeong Lim. Colored glass and steel wire compose their rhythm across the gallery wall.",
        captionKo: "Ha Jeong Lim 섹션 전시 전경. 색유리와 철선이 벽면을 캔버스 삼아 리듬을 그린다.",
      },
      {
        src: "/exhibitions/bit-geurim-2026/lim-glass-photo3.jpeg",
        orientation: "landscape",
        caption: "Corner installation view, Ha Jeong Lim. Glass that breathes with light, transforming the space around it.",
        captionKo: "Ha Jeong Lim 코너 설치 전경. 빛을 투과하는 유리가 공간 속에서 살아 숨쉰다.",
      },
    ],
  },
  {
    id: "e1",
    slug: "field-of-emotions-2026",
    title: "Field of Emotions — Group Exhibition",
    artists: ["Betty Moon", "Uiyeong Park", "Harin J"],
    venue: "FOEM Gallery",
    location: "Seoul, Korea",
    startDate: "2026-04-15",
    endDate: "2026-06-01",
    status: "past",
    coverImage: "/exhibitions/field-of-emotions-2026/cover.jpg",
    description: "A group exhibition exploring the intersection of emotion and material form across photography and painting.",
  },
  {
    id: "e7",
    slug: "tide-from-0-to-25-2026",
    title: "T.I.D.E — From 0 to 25: Erasing Boundaries, 25 Perspectives",
    artists: ["Betty Moon", "Uiyeong Park", "Seong Eun Park", "Harin J", "Byeong-gwan Seo", "Jae Eun Jeong", "Young Jae Lee", "Insue Kim"],
    venue: "수원시 만석전시관 제1전시실",
    location: "Suwon, Korea",
    startDate: "2026-03-02",
    endDate: "2026-03-09",
    status: "past",
    coverImage: "/exhibitions/tide-2026/from0to25.jpg",
    description: "25명의 작가가 사진, 조각, 회화 세 장르를 넘나드는 그룹전. 각자의 시선이 모여 새로운 흐름을 만듭니다.",
    videoUrl: "https://www.instagram.com/p/DVXjZGXCaNg/",
  },
  {
    id: "e8",
    slug: "tide-x-abijou-2025",
    title: "T.I.D.E X Abijou: Beauty in Our Mind",
    artists: ["Betty Moon", "Uiyeong Park", "Seong Eun Park", "Harin J", "Byeong-gwan Seo", "Jae Eun Jeong", "Young Jae Lee", "Insue Kim"],
    venue: "Noblesse Collection",
    location: "Seoul, Korea",
    startDate: "2025-12-03",
    endDate: "2025-12-09",
    status: "past",
    coverImage: "/exhibitions/tide-x-abijou-2025/tide-x-abijou-beauty-in-our-mind.jpg",
    description: "T.I.D.E와 Abijou의 협업 전시. '-다움(美, 自, 人)'을 키워드로 획일화된 미의 기준에 의문을 던지며, 다양한 언어와 문화적 배경을 가진 작가들이 각자의 서사로 정체성과 감정을 풀어냅니다.",
    videoUrl: "https://www.instagram.com/p/DR4LRVeCQus/",
  },
  {
    id: "e9",
    slug: "beyond-the-mirror-2025",
    title: "Beyond the Mirror — 본질을 향하여",
    artists: ["Betty Moon", "Uiyeong Park", "Seong Eun Park", "Harin J", "Byeong-gwan Seo", "Jae Eun Jeong", "Young Jae Lee", "Insue Kim"],
    venue: "Gallery ArtewIth",
    location: "Seoul, Korea",
    startDate: "2025-11-05",
    endDate: "2025-11-12",
    status: "past",
    coverImage: "/exhibitions/beyond-the-mirror-2025/beyond-the-mirror.jpg",
    description: "T.I.D.E 기획 그룹전. 25개의 시선이 모여 경계를 넘어 새로운 흐름을 만드는 순간.",
    videoUrl: "https://www.instagram.com/p/DQrhF6lCb9r/",
  },
  {
    id: "e5",
    slug: "layered-light-2025",
    title: "Layered Light",
    artists: ["Harin J"],
    venue: "FOEM Gallery",
    location: "Seoul, Korea",
    startDate: "2025-11-01",
    endDate: "2026-01-15",
    status: "past",
    coverImage: "/exhibitions/layered-light-2025/cover.jpg",
    description: "Harin J's debut solo exhibition at FOEM Gallery, tracing the boundary between memory and perception through layered painting.",
  },
  {
    id: "e6",
    slug: "golden-ground-2025",
    title: "Golden Ground",
    artists: ["Sung Eun Park", "Betty Moon"],
    venue: "Gallery Hyundai",
    location: "Seoul, Korea",
    startDate: "2025-06-10",
    endDate: "2025-08-20",
    status: "past",
    coverImage: "/exhibitions/golden-ground-2025/cover.jpg",
    description: "A dialogue between traditional Korean pigment work and contemporary photography.",
  },
  {
    id: "e4",
    slug: "mother-nature-2024",
    title: "Mother Nature 2024",
    artists: ["Betty Moon"],
    venue: "Seoul, Korea",
    location: "Seoul, Korea",
    startDate: "2024-10-01",
    endDate: "2024-11-30",
    status: "past",
    coverImage: "/exhibitions/mother-nature-2024/mother-nature-2024.jpg",
    description: "Betty Moon's solo exhibition presenting large-scale archival pigment prints that trace the boundary between the human body and the natural world.",
  },
];

export function getArtworksByArtist(artistId: string) {
  return artworks.filter((a) => a.artistId === artistId);
}

export function getArtworksByCategory(category: Artwork["category"]) {
  return artworks.filter((a) => a.category === category);
}

export function getArtistBySlug(slug: string) {
  return artists.find((a) => a.slug === slug);
}

export function getVideosByArtist(artistId: string) {
  return artistVideos.filter((v) => v.artistId === artistId);
}

export function getArtworkById(id: string) {
  return artworks.find((a) => a.id === id);
}

export function formatPrice(price: number, locale = "ko") {
  if (locale === "ko") {
    return price.toLocaleString("ko-KR") + "원";
  }
  return "₩" + price.toLocaleString("ko-KR");
}
