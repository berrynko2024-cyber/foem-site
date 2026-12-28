import type { ArtFair, ArtistVideo } from "@/lib/mockData";

/** 구조화 데이터(JSON-LD) 공용 조각 — 검색엔진·AI가 FOEM과 작가·작품을 같은 대상으로 묶어 이해하도록 @id로 연결한다. */

export const SITE = "https://www.foem.co.kr";
export const ORG_ID = `${SITE}/#organization`;
/** 다른 데이터 안에서 FOEM을 가리킬 때 사용 */
export const ORG_REF = { "@type": "ArtGallery", "@id": ORG_ID, name: "FOEM", url: SITE };

export const artistId = (slug: string) => `${SITE}/artists/${slug}#person`;

/** 주소·운영시간은 About 페이지에 보이는 내용과 항상 같게 유지할 것 */
export const ORGANIZATION = {
  "@type": "ArtGallery",
  "@id": ORG_ID,
  name: "FOEM",
  alternateName: ["포엠", "FOEM KOREA", "Field of Emotions", "Field of Emotion"],
  url: SITE,
  logo: `${SITE}/og-main.png`,
  image: `${SITE}/og-main.png`,
  description:
    "포엠(FOEM, Field of Emotions)은 한국 동시대 작가를 세계에 소개하는 서울의 컨템포러리 아트 갤러리입니다. 회화, 사진, 조각, 공예를 아우르며 해외 아트페어, 온라인 플랫폼, 4K 아티스트 필름으로 작가의 작업을 알립니다. FOEM is a contemporary art gallery in Seoul, presenting Korean artists to an international audience through art fairs abroad, an online platform and 4K artist films.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "논현로69길 8",
    addressLocality: "강남구",
    addressRegion: "서울특별시",
    addressCountry: "KR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "11:00",
    closes: "18:00",
  },
  sameAs: ["https://www.instagram.com/foem_korea", "https://www.youtube.com/@foemart"],
  contactPoint: {
    "@type": "ContactPoint",
    email: "berrynko2024@gmail.com",
    contactType: "customer service",
    availableLanguage: ["Korean", "English"],
  },
};

/** <script>에 안전하게 넣을 수 있는 JSON 문자열 */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function absoluteUrl(pathOrUrl?: string): string | undefined {
  if (!pathOrUrl) return undefined;
  if (pathOrUrl.startsWith("http")) return pathOrUrl;
  return `${SITE}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  };
}

/** uploadDate가 없으면 구글이 영상으로 인정하지 않으므로 만들지 않는다 */
export function videoObject(video: ArtistVideo, description: string) {
  const id = video.url.match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/)?.[1];
  if (!id || !video.uploadDate) return undefined;
  return {
    "@type": "VideoObject",
    name: video.title,
    description,
    thumbnailUrl: video.thumbnail ?? `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
    uploadDate: video.uploadDate,
    embedUrl: `https://www.youtube.com/embed/${id}`,
    publisher: ORG_REF,
  };
}

const CITY_KO: Record<string, string> = {
  "Karlsruhe, Germany": "독일 카를스루에",
  "Berlin, Germany": "독일 베를린",
  "Hong Kong": "홍콩",
  "Ankara, Turkey": "튀르키예 앙카라",
  "Seoul, Korea": "서울",
  "Miami Beach, FL": "미국 마이애미 비치",
};

/** 아트페어 한글 소개 한 줄 — 행사명·장소·기간만으로 만든다 (날짜는 YYYY-MM-DD) */
export function artFairSummaryKo(fair: ArtFair): string {
  const [sy, sm, sd] = fair.startDate.split("-").map(Number);
  const [ey, em, ed] = fair.endDate.split("-").map(Number);
  const end = ey !== sy ? `${ey}년 ${em}월 ${ed}일` : em !== sm ? `${em}월 ${ed}일` : `${ed}일`;
  const place = `${CITY_KO[fair.location] ?? fair.location} ${fair.venue}`;
  const verb =
    fair.status === "past" ? "에 참가했습니다" : fair.status === "current" ? "에 참가하고 있습니다" : "에 참가합니다";
  return `포엠(FOEM)은 ${sy}년 ${sm}월 ${sd}일부터 ${end}까지 ${place}에서 열리는 아트페어 ${fair.name}${verb}.`.replace(
    "열리는",
    fair.status === "past" ? "열린" : "열리는"
  );
}
