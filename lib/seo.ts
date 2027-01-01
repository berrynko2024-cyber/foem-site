import type { Metadata } from "next";
import type { Artwork } from "@/lib/mockData";

/**
 * 한국어 검색용 제목·설명 문구.
 * 제목은 "한글명 영문명 — 분야 | FOEM 포엠" 순서, 설명은 검색 결과에서 잘리지 않는 80~100자.
 * og/twitter 설명도 같은 문구를 써야 X(트위터) 공유 카드가 루트 기본 문구로 고정되지 않는다.
 */

const SITE = "https://www.foem.co.kr";
const DEFAULT_OG_IMAGE = { url: "/og-main.png", width: 2172, height: 1258, alt: "FOEM — Field of Emotion" };

export const HOME_SEO = {
  title: "FOEM 포엠 | 컨템포러리 아트 갤러리 · 2027 작가 8인",
  description:
    "포엠(FOEM)은 한국 동시대 작가를 세계에 소개하는 서울의 컨템포러리 아트 갤러리입니다. 베티문, 서병관, 이영재, 정재은 등 작가 8인의 회화, 사진, 조각, 공예를 만나보세요.",
};

export const ARTISTS_SEO = {
  title: "작가 소개 | 회화·사진·유리·조각 | FOEM 포엠",
  description:
    "베티문, 이영재, 서병관, 정재은, 정정훈, 정회윤, 임영수, 임세현. 포엠과 함께하는 작가 8인의 작품 세계와 원화를 만나보세요.",
  introEn:
    "Betty Moon, Young Jae Lee, Byeong Gwan Seo, Jae Eun Jeong, Junghoon Jung, Hoe Yoon Choung, Young Soo Lim and Se Hyun Yim. Meet the eight artists of FOEM and their original works.",
};

/** 목록 페이지는 제목·설명에 더해 페이지 상단에 보이는 한글 소개(intro)도 함께 둔다 — 화면 글이 거의 영어뿐이라 한국어 검색에 걸릴 본문이 부족했음. */
export const SHOP_SEO = {
  title: "작품 구매 | 회화·사진·유리·조각 원화 | FOEM 포엠",
  description:
    "베티문, 이영재, 서병관, 정재은, 정정훈, 임영수, 임세현 등 포엠 작가들의 회화·사진·유리·조각 원화를 온라인으로 소장하세요. 정품 인증서 포함, 해외 배송.",
  intro:
    "포엠(FOEM) 작가들의 회화, 사진, 유리, 조각 원화를 한곳에서 만나보세요. 모든 작품은 정품 인증서와 함께 보내드리며 해외 배송도 가능합니다.",
  introEn:
    "Original paintings, photographs, glass and sculpture by the artists of FOEM, all in one place. Every work comes with a certificate of authenticity, and we ship worldwide.",
};

export const ART_FAIR_SEO = {
  title: "아트페어 | 카를스루에·베를린·홍콩·앙카라 | FOEM 포엠",
  description:
    "포엠은 2027년 2월 독일 art KARLSRUHE(아트 카를스루에)에 참가합니다. Positions Berlin, Affordable Art Fair Hong Kong, ARTANKARA, AQUA Art Miami 등 해외 아트페어에서 한국 컨템포러리 작가들을 소개합니다.",
  intro:
    "포엠(FOEM)은 유럽·아시아·미국의 아트페어에서 한국 컨템포러리 작가들을 소개합니다. 2026년 베를린 Positions Berlin Art Fair, 앙카라 ARTANKARA, 홍콩 Affordable Art Fair, 서울 BANK Art Fair에 참가했고, 2025년에는 마이애미 AQUA Art Miami와 서울아트쇼에 참여했습니다. 2027년 2월에는 독일 아트 카를스루에(art KARLSRUHE)에 참가합니다.",
  introEn:
    "FOEM presents contemporary Korean artists at art fairs in Europe, Asia and the United States. In 2026 we took part in Positions Berlin Art Fair, ARTANKARA in Ankara, Affordable Art Fair Hong Kong and BANK Art Fair in Seoul, following AQUA Art Miami and Seoul Art Show in 2025. In February 2027 we take part in art KARLSRUHE in Germany.",
};

export const EXHIBITIONS_SEO = {
  title: "전시 | 포엠 작가 개인전·단체전 | FOEM 포엠",
  description:
    "베티문 사진전 「beyond the frame」, 수원시립만석미술관 「빛, 그림을 그리다」, 포엠 단체전 「Field of Emotions」 등 포엠 작가들의 전시 소식.",
  intro:
    "포엠 작가들이 참여한 개인전과 단체전을 소개합니다. 진행 중인 전시와 예정된 전시, 지난 전시 기록을 한곳에서 볼 수 있습니다.",
  introEn:
    "Solo and group exhibitions featuring the artists of FOEM. Browse current, upcoming and past shows in one place.",
};

export const ABOUT_SEO = {
  title: "포엠 소개 | 서울 강남 컨템포러리 아트 갤러리 | FOEM 포엠",
  description:
    "포엠(FOEM, Field of Emotions)은 한국 동시대 작가를 세계에 소개하는 서울 강남의 컨템포러리 아트 갤러리입니다. 해외 아트페어, 온라인 플랫폼, 4K 아티스트 필름으로 작가를 알립니다.",
};

export const VIDEO_SEO = {
  title: "작가 영상 | 작업실·전시 인터뷰 | FOEM 포엠",
  description:
    "베티문, 이영재, 서병관 작가의 작업 과정과 전시를 담은 포엠(FOEM)의 아티스트 필름을 만나보세요.",
};

export const CONSULTING_SEO = {
  title: "아트 컨설팅 | 공간에 맞는 원화 추천 | FOEM 포엠",
  description:
    "집·사무실·상업 공간에 어울리는 그림을 찾고 계신가요? 공간과 취향, 예산에 맞춰 포엠(FOEM)이 원화를 제안해 드립니다.",
};

export const INSIGHTS_SEO = {
  title: "인사이트 | 재료와 기법으로 읽는 미술 | FOEM 포엠",
  description:
    "유리 캐스팅과 블로잉은 무엇이 다를까요? 재료와 기법, 작품 보는 법을 갤러리 포엠(FOEM)이 작가들의 실제 작품으로 쉽게 설명합니다.",
  intro: "작품을 만드는 재료와 기법, 작품을 보는 법을 포엠 작가들의 작업과 함께 이야기합니다.",
  introEn: "Materials, methods and ways of looking at art, told through the work of FOEM artists.",
};

export const JOIN_SEO = {
  title: "작가 모집 | 해외 아트페어·전시 | FOEM 포엠",
  description:
    "포엠(FOEM)과 함께 세계 무대로 나갈 작가를 모집합니다. 2027년 작가 모집을 준비 중입니다.",
};

/**
 * roleEn/roleKo: 작가 페이지 이름 위·아래에 실제로 보이는 직함 (예: "Glass Artist" / "유리작가 · 유리 공예가").
 * 검색은 화면에 보이는 글을 가장 중요하게 보므로, 찾히고 싶은 직함은 여기 넣는다. 구조화 데이터 jobTitle에도 들어감.
 * keywords: 메타 keywords에 추가할 검색어.
 */
type ArtistSeo = {
  nameKo: string;
  nameEn: string;
  title: string;
  description: string;
  roleEn?: string;
  roleKo?: string;
  keywords?: string[];
  /** 검색·공유 미리보기 사진. 프로필 원본이 너무 클 때(5MB 이상)만 가벼운 사본을 지정 */
  ogImage?: string;
};

export const ARTIST_SEO: Record<string, ArtistSeo> = {
  "betty-moon": {
    nameKo: "베티문",
    nameEn: "Betty Moon",
    title: "베티문 Betty Moon 사진작가 | 파인아트 사진 작품 | FOEM 포엠",
    description:
      "모든 사물에 흐르는 고유한 에너지를 믿고, 공기의 결이 바뀌는 순간을 기다립니다. 뉴욕에서 15년 이상 활동한 사진작가 베티문(문유경)의 감성 사진.",
    roleEn: "Fine Art Photographer",
    roleKo: "사진작가 · 파인아트 사진작가",
    keywords: ["베티문 사진작가", "사진작가 베티문", "문유경", "파인아트 사진", "감성 사진"],
  },
  "young-jae-lee": {
    nameKo: "이영재",
    nameEn: "Young Jae Lee",
    title: "이영재 작가 Young Jae Lee 유리작가 | 유리 캐스팅 작품 | FOEM 포엠",
    description:
      "유리작가·유리 공예가 이영재(Young Jae Lee). 우리는 시간을 가두어 둘 수 있을까요? 유리 캐스팅과 퓨징으로 지나가는 빛과 시간이 잠시 머물 자리를 만듭니다. 「새벽」, 「Dream」, 「도시풍경」 연작.",
    roleEn: "Glass Artist",
    roleKo: "유리작가 · 유리 공예가",
    keywords: ["이영재 작가", "유리작가 이영재", "유리작가", "유리 공예가", "유리공예가", "Glass Artist", "글라스 아티스트", "캐스트 글라스", "유리 캐스팅", "유리 퓨징", "유리 공예"],
  },
  "byeong-gwan-seo": {
    nameKo: "서병관",
    nameEn: "Byeong Gwan Seo",
    title: "서병관 작가 Byeong Gwan Seo 조각가 | 선악과 철 조각 | FOEM 포엠",
    description:
      "붓 대신 불대를 듭니다. 3,000도의 불꽃으로 사과의 속을 비우고, 상처 입은 철을 이어 회복을 그리는 조각가 서병관 작가의 「선악과(The Forbidden Fruit)」 연작.",
    roleEn: "Sculptor",
    roleKo: "조각가 · 철 조각가",
    keywords: ["서병관 작가", "서병관 조각가", "조각가 서병관", "선악과", "철 조각", "용접 조각", "The Forbidden Fruit"],
  },
  "hoe-yoon-choung": {
    nameKo: "정회윤",
    nameEn: "Hoe Yoon Choung",
    title: "정회윤 작가 Hoe Yoon Choung | 옻칠·자개 회화 작가, 버드나무 화가 | FOEM 포엠",
    description:
      "옻칠과 자개를 매개로 회화를 탐구하는 현대 미술가 정회윤. '버드나무 화가'로 불리며, 전통 목태칠기 기법을 회화로 확장해 한강·사막·소금호수의 풍경을 기억과 삶의 여정으로 그립니다.",
    roleEn: "Lacquer & Mother of Pearl Painter",
    roleKo: "옻칠·자개 회화 작가 · 현대 미술가 · 버드나무 화가",
    keywords: ["정회윤 작가", "옻칠 자개", "옻칠 작가", "옻칠 회화", "자개 작가", "자개 회화", "나전", "버드나무 화가", "목태칠기"],
  },
  "young-soo-lim": {
    nameKo: "임영수",
    nameEn: "Young Soo Lim",
    title: "임영수 화가 Young Soo Lim | 지리산 연작 회화 | FOEM 포엠",
    description:
      "색과 선, 겹겹이 쌓은 마티에르로 기억과 소멸의 흔적을 그리는 화가 임영수. 「지리산」 연작과 「존재의 흔적」 등 혼합 재료 회화를 소개합니다.",
    roleEn: "Painter",
    roleKo: "회화 작가",
    keywords: ["임영수 작가", "혼합 재료 회화", "지리산 그림", "마티에르"],
  },
  "se-hyun-yim": {
    nameKo: "임세현",
    nameEn: "Se Hyun Yim",
    title: "임세현 작가 Se Hyun Yim | 도자 회화 작품 | FOEM 포엠",
    description:
      "도자기 조각과 여러 재료로 평범한 일상의 사물과 풍경을 그리는 도자 회화 작가 임세현. 「장식장」「시각놀이」「하나의 끝, 하나의 시작」 등을 소개합니다.",
    roleEn: "Ceramic Painter",
    roleKo: "도자 회화 작가",
    keywords: ["임세현 작가", "도자 회화", "도자기 그림", "세라믹 아트"],
  },
  "junghoon-jung": {
    nameKo: "정정훈",
    nameEn: "Junghoon Jung",
    title: "유리작가 정정훈 Junghoon Jung | 블로잉 유리 작품 | FOEM 포엠",
    description:
      "뜨거운 유리를 불어 긴장과 조화의 형태를 만드는 유리작가 정정훈. 유리와 돌, 금속이 만나는 「Kairos」 연작 등 블로잉 유리 작품을 소개합니다.",
    roleEn: "Glass Artist",
    roleKo: "유리작가",
    keywords: ["유리작가 정정훈", "유리작가", "유리 블로잉", "Glass Artist"],
  },
  "jae-eun-jeong": {
    nameKo: "정재은",
    nameEn: "Jae Eun Jeong",
    title: "정재은 작가 Jae Eun Jeong | Interval 연작 회화 | FOEM 포엠",
    description:
      "사라진 장소는 어디에 남을까요? 보이지 않는 기억과 보이는 형태 사이의 간격을 선과 색면으로 그리는 회화 작가 정재은의 「Interval」 연작.",
    roleEn: "Painter",
    roleKo: "회화 작가",
    keywords: ["정재은 작가", "정재은 Interval", "Interval", "구조와 속력으로", "회화 작가"],
    ogImage: "/og/artists/jae-eun-jeong.jpg",
  },
};

/**
 * 이름이 같은 작품끼리 검색 제목이 겹치지 않게 하는 구분. 값이 "spec"이면 연도·크기를, 숫자면 번호를 붙인다.
 * 같은 작가가 같은 제목의 작품을 새로 올리면 여기에 id를 추가할 것.
 */
const SAME_TITLE: Record<string, { mark: string; label: string }> = {
  w74: { mark: "spec", label: "서병관 철 조각" },
  w75: { mark: "spec", label: "서병관 철 조각" },
  w76: { mark: "spec", label: "서병관 철 조각" },
  w77: { mark: "spec", label: "서병관 철 조각" },
  w78: { mark: "spec", label: "서병관 철 조각" },
  w81: { mark: "spec", label: "서병관 철 조각" },
  w45: { mark: "spec", label: "이영재 유리 캐스팅" },
  w46: { mark: "spec", label: "이영재 유리 캐스팅" },
  w103: { mark: "spec", label: "이영재 유리 캐스팅" },
  w100: { mark: "1", label: "이영재 유리 퓨징" },
  w101: { mark: "2", label: "이영재 유리 퓨징" },
};

/** 작품 상세 페이지용 제목·설명 템플릿 (작품이 많아 개별 작성 대신 자동 생성). */
export function artworkSeo(work: Artwork, artistSlug?: string) {
  const artist = artistSlug ? ARTIST_SEO[artistSlug] : undefined;
  const nameKo = artist?.nameKo;
  const nameEn = artist?.nameEn ?? work.artistName;
  const byline = nameKo ? `${nameKo} ${nameEn}` : nameEn;

  const specs = [work.medium, work.dimensions].filter(Boolean).join(", ");
  const year = work.year ? `(${work.year})` : "";
  const descKo = work.description_ko?.replace(/\n+/g, " ").trim();
  // 짧은 설명("유리 퓨징.")엔 말줄임표를 붙이지 않음
  const snippet = descKo ? `${descKo.length > 110 ? `${descKo.slice(0, 110)}…` : descKo} ` : "";

  // 한글 제목이 따로 있으면 "선악과 The Forbidden Fruit"처럼 함께 쓴다
  const fullTitle = work.title_ko && work.title_ko !== work.title ? `${work.title_ko} ${work.title}` : work.title;
  const same = SAME_TITLE[work.id];
  const mark = same?.mark === "spec" ? `${work.year}, ${work.dimensions?.replace(/\s+/g, "") ?? ""}` : same?.mark;
  const name = same && same.mark !== "spec" ? `${fullTitle} ${same.mark}` : fullTitle;

  return {
    title: same ? `${fullTitle} ${mark} | ${same.label} | FOEM` : `${fullTitle} | ${byline} | FOEM 포엠`,
    description: `${snippet}${artist?.roleKo ? `${artist.roleKo.split(" · ")[0]} ${nameKo ?? nameEn}의` : `${nameKo ?? nameEn} 작가의`} 「${name}」${year}.${specs ? ` ${specs}.` : ""} ${work.notForSale ? "FOEM 포엠 소개 작품." : "정품 인증서 포함 원화 구매·문의는 FOEM."}`,
  };
}

/**
 * title은 루트 레이아웃의 "%s | FOEM" 템플릿을 거치지 않도록 absolute로 넣고,
 * og/twitter에도 같은 문구를 채운다.
 */
export function buildSeoMetadata({
  title,
  description,
  path,
  images,
}: {
  title: string;
  description: string;
  path: string;
  images?: { url: string; alt?: string; width?: number; height?: number }[];
}): Metadata {
  const url = `${SITE}${path}`;
  // 하위 페이지의 openGraph/twitter는 루트 값을 통째로 덮어쓰므로 이미지가 없으면 기본 OG 이미지를 다시 넣는다.
  const ogImages = images && images.length > 0 ? images : [DEFAULT_OG_IMAGE];
  return {
    title: { absolute: title },
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "FOEM",
      type: "website",
      locale: "ko_KR",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImages.map((i) => i.url),
    },
    alternates: { canonical: url },
  };
}

/** "유리작가 이영재"처럼 대표 직함을 붙인 한글 이름. 작가 페이지로 가는 링크 글자에 쓴다 — 검색엔진은 링크 글자로 그 페이지가 무엇인지 판단한다. */
export function artistLabelKo(slug?: string): string | undefined {
  const seo = slug ? ARTIST_SEO[slug] : undefined;
  if (!seo) return undefined;
  const role = seo.roleKo?.split(" · ")[0];
  return role ? `${role} ${seo.nameKo}` : seo.nameKo;
}
