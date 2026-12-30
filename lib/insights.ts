/**
 * Insights(정보 글) 원고. 새 글은 배열 맨 앞에 추가하면 목록·사이트맵·llms.txt·작가 페이지 링크에 자동으로 들어간다.
 * 글 구조: 첫 문단에서 질문에 바로 답하기 → 정보 → 마지막에 "이렇게 작업하는 작가가 있습니다"로 연결.
 * - 네이버 블로그 글과 같은 문장을 쓰지 말 것 (중복 글로 처리될 수 있음)
 * - 가격은 적지 않는다. 사실은 근거가 있는 것만 적고 sources에 출처를 남긴다
 * - 사진은 긴 변 1600px 이하 webp로 줄여 public/insights/{slug}/ 에 넣는다 (Vercel 이미지 변환을 거치지 않음)
 */
type Text = { ko: string; en: string };
export type InsightImage = { src: string; width: number; height: number; alt: Text; caption: Text; href?: string };
export type InsightBlock =
  | { type: "p"; text: Text }
  | { type: "h2"; text: Text }
  | { type: "image"; image: InsightImage }
  /** 세로 사진 두 장 나란히 (휴대폰에서는 위아래) */
  | { type: "images"; images: [InsightImage, InsightImage] }
  | { type: "table"; head: Text[]; rows: Text[][] }
  | { type: "list"; items: Text[] };

export type Insight = {
  slug: string;
  /** 검색 결과 제목 */
  seoTitle: string;
  description: string;
  title: Text;
  /** 첫 문단 — 질문에 대한 답 */
  lead: Text;
  /** 목록 사진 아래 작은 분류 글자 */
  category: Text;
  date: string;
  updated?: string;
  cover: InsightImage;
  shareImage: string;
  body: InsightBlock[];
  /** 정보 뒤에 이어지는 작가 소개 */
  artistsTitle: Text;
  artists: { slug: string; name: Text; text: Text; works: { href: string; label: Text }[] }[];
  sources: { label: string; url: string }[];
};

const GLASS = "/insights/glass-casting-blowing-fusing";
const STEEL = "/insights/steel-sculpture-forging-welding";

export const INSIGHTS: Insight[] = [
  {
    slug: "steel-sculpture-forging-welding",
    seoTitle: "철 조각은 어떻게 만들까 — 단조와 용접, 관리법까지 | FOEM 포엠",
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
      {
        type: "image",
        image: {
          src: `${STEEL}/byeong-gwan-seo-forbidden-fruit-forged-welded-bitten-apple.webp`,
          width: 1500,
          height: 1000,
          alt: { ko: "한 입 베어 문 모양의 철 사과 조각이 나무 받침 위에 놓인 모습, 서병관 선악과", en: "The Forbidden Fruit by Byeong Gwan Seo, a bitten steel apple on a wooden base" },
          caption: { ko: "단조와 아세틸렌 용접을 함께 쓴 작품. 서병관, 선악과, 19 × 18 × 22 cm, 2026", en: "Forging and acetylene welding in one work. Byeong Gwan Seo, The Forbidden Fruit, 19 × 18 × 22 cm, 2026" },
          href: "/shop/w78",
        },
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
    sources: [
      { label: "TWI, Oxy-fuel Welding", url: "https://www.twi-global.com/technical-knowledge/job-knowledge/oxy-fuel-welding-003" },
      { label: "Linde, Hot Forming", url: "https://www.linde-gas.com/processes/flame-treatment/hot-forming" },
      { label: "Peggy Guggenheim Collection, Julio González", url: "https://www.guggenheim-venice.it/en/art/artists/julio-gonzalez/" },
      { label: "Banco de España Collection, Julio González", url: "https://coleccion.bde.es/wca/en/secciones/coleccion/artistas/julio-gonzalez-770.html" },
      { label: "Canadian Conservation Institute, Iron Objects", url: "https://www.canada.ca/en/conservation-institute/services/care-objects/metals/basic-care-iron.html" },
    ],
  },
  {
    slug: "glass-casting-blowing-fusing",
    seoTitle: "유리 캐스팅·블로잉·퓨징의 차이 — 유리 공예 기법 비교 | FOEM 포엠",
    description:
      "틀에 녹이면 캐스팅, 숨을 불어 넣으면 블로잉, 유리 조각을 겹쳐 붙이면 퓨징입니다. 유리 공예의 세 기법을 비교하고 작품을 보고 구별하는 법을 알려드립니다.",
    title: {
      ko: "유리 캐스팅, 블로잉, 퓨징은 무엇이 다를까",
      en: "Glass Casting, Blowing and Fusing: What Is the Difference?",
    },
    lead: {
      ko: "틀 안에서 유리를 녹여 형태를 얻으면 캐스팅, 녹은 유리에 숨을 불어 넣어 부풀리면 블로잉, 유리 조각을 겹쳐 가마의 열로 붙이면 퓨징입니다. 같은 유리지만 만드는 방법에 따라 빛이 지나가는 모습이 달라집니다.",
      en: "Casting melts glass inside a mold. Blowing inflates molten glass with breath. Fusing layers pieces of glass and joins them with the heat of a kiln. The material is the same, but each method changes how light moves through it.",
    },
    category: { ko: "유리", en: "Glass" },
    date: "2026-12-28",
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
      { type: "h2", text: { ko: "세 기법을 한눈에 비교하기", en: "The three methods side by side" } },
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
      { type: "h2", text: { ko: "유리 캐스팅: 틀 안에서 녹여 굳힌다", en: "Glass casting: melted and set in a mold" } },
      {
        type: "p",
        text: {
          ko: "먼저 만들고 싶은 모양의 틀을 준비합니다. 틀에 유리를 채워 가마에서 녹이면 유리가 틀의 모양을 따라 흘러 들어갑니다. 이렇게 가마에서 하는 방법을 킬른 캐스팅이라고 하고, 녹은 유리를 틀에 바로 붓는 방법도 있습니다.",
          en: "The artist first prepares a mold in the shape of the work. Glass is placed in it and melted in a kiln until it flows into the form. This is called kiln casting. Molten glass can also be poured straight into a mold.",
        },
      },
      {
        type: "p",
        text: {
          ko: "캐스팅으로는 속이 꽉 찬 두꺼운 형태를 만들 수 있습니다. 그래서 같은 색이라도 두꺼운 곳은 짙고 얇은 곳은 밝습니다. 두꺼울수록 천천히 식혀야 하므로 가마에서 기다리는 시간도 길어집니다.",
          en: "Casting allows thick, solid forms. The same color looks deep where the glass is thick and bright where it is thin. The thicker the piece, the more slowly it has to cool, so the wait in the kiln grows longer.",
        },
      },
      { type: "h2", text: { ko: "유리 블로잉: 숨으로 부풀린다", en: "Glass blowing: shaped by breath" } },
      {
        type: "p",
        text: {
          ko: "긴 파이프 끝에 녹은 유리를 감아 올린 다음 숨을 불어 넣습니다. 유리가 처지지 않도록 파이프를 계속 돌리면서, 식기 전에 모양을 잡습니다. 입으로 부는 유리라고 하면 대부분 이 기법을 말합니다.",
          en: "Molten glass is gathered on the end of a long pipe and inflated with breath. The pipe keeps turning so the glass does not sag, and the shape has to be found before it cools. This is the method most people picture when they think of glassmaking.",
        },
      },
      {
        type: "p",
        text: {
          ko: "병이나 화병처럼 속이 빈 둥근 형태가 잘 나옵니다. 고쳐 만들 시간이 짧아서 손의 숙련과 순간의 판단이 작품에 그대로 남습니다.",
          en: "It suits hollow, rounded forms such as bottles and vases. There is little time to correct a move, so skill and quick decisions stay visible in the finished work.",
        },
      },
      {
        type: "image",
        image: {
          src: `${GLASS}/junghoon-jung-horaizon-blown-glass.webp`,
          width: 1100,
          height: 1473,
          alt: { ko: "블로잉으로 만든 여러 색의 유리병, 정정훈 Horaizon", en: "Horaizon by Junghoon Jung, blown glass bottles in several colors" },
          caption: { ko: "유리 블로잉. 정정훈, Horaizon, 2026", en: "Glass blowing. Junghoon Jung, Horaizon, 2026" },
          href: "/shop/junghoonjung-horaizon",
        },
      },
      { type: "h2", text: { ko: "유리 퓨징: 조각을 겹쳐 하나로 붙인다", en: "Glass fusing: pieces joined into one" } },
      {
        type: "p",
        text: {
          ko: "색유리를 잘라 원하는 대로 놓고 가마에 넣습니다. 보통 700~820도 정도에서 유리끼리 붙습니다. 온도가 낮으면 조각의 모양이 살아 있고, 높으면 경계가 부드럽게 녹아 하나가 됩니다.",
          en: "Colored glass is cut, arranged and fired in a kiln, usually at roughly 700 to 820°C. At lower temperatures the pieces keep their shape. At higher ones their edges soften and merge.",
        },
      },
      {
        type: "p",
        text: {
          ko: "색을 나란히 놓고 겹치는 일이 중요해서 세 기법 가운데 그림을 그리는 일과 가장 가깝습니다.",
          en: "Placing and layering color matters most here, which makes fusing the closest of the three to painting.",
        },
      },
      {
        type: "image",
        image: {
          src: "https://fmuhbydxjcledavkxtiq.supabase.co/storage/v1/object/public/artworks/positions-2026-w100.png",
          width: 459,
          height: 347,
          alt: { ko: "색유리 조각을 붙인 유리 퓨징 작품, 이영재 도시풍경", en: "City Landscape by Young Jae Lee, fused pieces of colored glass" },
          caption: { ko: "유리 퓨징. 이영재, 도시풍경, 30 × 40 × 3.5 cm, 2025", en: "Glass fusing. Young Jae Lee, City Landscape, 30 × 40 × 3.5 cm, 2025" },
          href: "/shop/youngjaelee-citylandscape",
        },
      },
      { type: "h2", text: { ko: "작품을 보고 구별하는 법", en: "How to tell them apart" } },
      {
        type: "list",
        items: [
          { ko: "속이 비어 있고 둥글면 블로잉일 가능성이 큽니다.", en: "Hollow and rounded: probably blown." },
          { ko: "속이 꽉 차 있고 두께에 따라 색이 달라지면 캐스팅을 떠올려 보세요.", en: "Solid, with color that shifts by thickness: think of casting." },
          { ko: "납작하고 색 조각의 경계가 보이면 퓨징일 가능성이 큽니다.", en: "Flat, with visible edges between colors: probably fused." },
        ],
      },
      {
        type: "p",
        text: {
          ko: "한 작품에 두 가지 기법을 함께 쓰기도 하니, 정확한 기법은 작품 정보의 재료 항목에서 확인하는 것이 좋습니다.",
          en: "Some works combine two methods, so check the medium listed with the work to be sure.",
        },
      },
      { type: "h2", text: { ko: "세 기법 모두 천천히 식혀야 한다", en: "All three need to cool slowly" } },
      {
        type: "p",
        text: {
          ko: "뜨거운 유리가 갑자기 식으면 안쪽에 힘이 남아 금이 가거나 깨질 수 있습니다. 그래서 만든 뒤에는 온도를 서서히 내리는 서냉(annealing)을 거칩니다. 완성된 작품도 급격한 온도 변화를 피하고, 빛이 드는 자리에 두면 하루 동안 달라지는 색을 볼 수 있습니다.",
          en: "Glass that cools too fast keeps stress inside and can crack. After shaping, its temperature is lowered gradually, a step called annealing. Keep a finished work away from sudden changes in temperature, and place it where light can reach it to see its color change through the day.",
        },
      },
    ],
    artistsTitle: { ko: "이렇게 작업하는 작가가 있습니다", en: "Artists who work this way" },
    artists: [
      {
        slug: "young-jae-lee",
        name: { ko: "유리작가 이영재", en: "Young Jae Lee" },
        text: {
          ko: "유리 캐스팅을 중심으로 퓨징도 함께 씁니다. 집과 배의 형태를 유리로 만들어 지나가는 빛과 시간이 잠시 머물 자리를 만듭니다.",
          en: "Lee works mainly in casting, and also in fusing. Houses and boats made of glass become places where passing light and time can rest for a moment.",
        },
        works: [
          { href: "/shop/youngjaelee-dawn", label: { ko: "캐스팅 작품 dawn", en: "dawn, cast glass" } },
          { href: "/shop/youngjaelee-citylandscape2", label: { ko: "퓨징 작품 도시풍경", en: "City Landscape, fused glass" } },
        ],
      },
      {
        slug: "junghoon-jung",
        name: { ko: "유리작가 정정훈", en: "Junghoon Jung" },
        text: {
          ko: "블로잉을 중심으로 작업합니다. 중력과 원심력, 손의 움직임이 맞물려 생기는 ‘계획된 우연’으로 긴장과 조화의 형태를 만듭니다.",
          en: "Jung works mainly in blown glass. Gravity, centrifugal force and the movement of the hand meet in what the artist calls planned chance, giving form to tension and harmony.",
        },
        works: [
          { href: "/shop/junghoonjung-horaizon", label: { ko: "블로잉 작품 Horaizon", en: "Horaizon, blown glass" } },
          { href: "/shop/junghoonjung-poison", label: { ko: "블로잉 작품 Poison", en: "Poison, blown glass" } },
        ],
      },
    ],
    sources: [
      { label: "UrbanGlass, Glass Glossary", url: "https://urbanglass.org/classes/glossary-of-terms" },
      { label: "Wikipedia, Glass fusing", url: "https://en.wikipedia.org/wiki/Glass_fusing" },
    ],
  },
];

export const insightPath = (x: Pick<Insight, "slug">) => `/insights/${x.slug}`;
export const getInsight = (slug: string) => INSIGHTS.find((x) => x.slug === slug);
export const insightsByArtist = (artistSlug: string) => INSIGHTS.filter((x) => x.artists.some((a) => a.slug === artistSlug));
