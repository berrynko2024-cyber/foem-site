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

export const INSIGHTS: Insight[] = [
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
