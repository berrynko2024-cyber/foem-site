import { artists as mockArtists, artworks as mockArtworks, artFairs as mockArtFairs, exhibitions as mockExhibitions } from "@/lib/mockData";
import {
  supabase,
  mapDbArtistToArtist,
  mapDbArtworkToArtwork,
  mapDbArtFairToArtFair,
  mapDbExhibitionToExhibition, ARTWORK_PUBLIC_COLUMNS } from "@/lib/supabase";
import { artFairPath } from "@/lib/artFairStatus";
import { artworkPath } from "@/lib/artworkPath";
import { exhibitionPath } from "@/lib/exhibitionPath";
import { ARTIST_SEO } from "@/lib/seo";
import { ARTIST_PROFILE } from "@/lib/artistProfile";
import { ART_FAIR_PROFILE } from "@/lib/artFairProfile";
import { FAQ } from "@/lib/faq";
import { INSIGHTS, insightPath } from "@/lib/insights";
import { byArtistId } from "@/lib/artistOrder";
import { SITE } from "@/lib/structuredData";

// AI 검색·답변 서비스가 읽기 쉽게 사이트 내용을 요약한 텍스트 (https://llmstxt.org). DB에서 자동으로 만들어진다.
export const revalidate = 3600;

export async function GET() {
  const [a, w, f, e] = await Promise.all([
    supabase.from("artists").select("*"),
    supabase.from("artworks").select(ARTWORK_PUBLIC_COLUMNS),
    supabase.from("art_fairs").select("*"),
    supabase.from("exhibitions").select("*"),
  ]);
  const artists = [...(a.data?.length ? a.data.map(mapDbArtistToArtist) : mockArtists)].sort(byArtistId);
  const works = w.data?.length ? w.data.map(mapDbArtworkToArtwork) : mockArtworks;
  const byDate = (x: { startDate: string }, y: { startDate: string }) => y.startDate.localeCompare(x.startDate);
  const fairs = [...(f.data?.length ? f.data.map(mapDbArtFairToArtFair) : mockArtFairs)].sort(byDate);
  const exhibitions = [...(e.data?.length ? e.data.map(mapDbExhibitionToExhibition) : mockExhibitions)].sort(byDate);

  const lines: string[] = [
    "# FOEM (포엠)",
    "",
    "> FOEM (Field of Emotions, 포엠) is a contemporary art gallery in Gangnam, Seoul, presenting Korean artists to an international audience. Its program spans painting, photography, sculpture and craft by eight artists, shared through art fairs abroad, an online platform and 4K artist films. 포엠은 한국 동시대 작가를 세계에 소개하는 서울 강남의 컨템포러리 아트 갤러리입니다. 작가 8인의 회화, 사진, 조각, 공예를 해외 아트페어, 온라인 플랫폼, 4K 아티스트 필름으로 알립니다.",
    "",
    "- Address: 8 Nonhyeon-ro 69-gil, Gangnam-gu, Seoul (서울특별시 강남구 논현로69길 8)",
    "- Hours: Tuesday – Saturday, 11 am – 6 pm",
    "- Instagram: https://www.instagram.com/foem_korea",
    "- YouTube: https://www.youtube.com/@foemart",
    "",
    "## Pages",
    "",
    `- [About](${SITE}/about): gallery introduction, location, FAQ`,
    `- [Artists](${SITE}/artists): represented artists`,
    `- [Shop](${SITE}/shop): original works`,
    `- [Art Fair](${SITE}/art-fair): art fair participation`,
    `- [Exhibitions](${SITE}/exhibitions): solo and group exhibitions`,
    `- [Art Consulting](${SITE}/consulting): artwork recommendations for a space`,
    "",
    "## Insights",
    "",
    ...INSIGHTS.map((x) => `- [${x.title.en} (${x.title.ko})](${SITE}${insightPath(x)}): ${x.lead.en} ${x.lead.ko}`),
    "",
    "## Artists",
    "",
    ...artists.map((x) => {
      const seo = ARTIST_SEO[x.slug];
      const profile = ARTIST_PROFILE[x.slug];
      const about = profile ? `${profile.introEn} ${profile.introKo}` : seo?.description ?? x.bio.replace(/\s+/g, " ").slice(0, 160);
      return `- [${x.name}${seo ? ` (${seo.nameKo})` : ""}](${SITE}/artists/${x.slug}): ${about}`;
    }),
    "",
    "## Art fairs",
    "",
    ...fairs.map((x) => `- [${x.name}](${SITE}${artFairPath(x)}): ${x.startDate} – ${x.endDate}, ${x.venue}, ${x.location}${ART_FAIR_PROFILE[x.slug ?? ""] ? `. ${ART_FAIR_PROFILE[x.slug ?? ""].about[0].en}` : ""}`),
    "",
    "## Exhibitions",
    "",
    ...exhibitions.map((x) => `- [${x.title}](${SITE}${exhibitionPath(x)}): ${[`${x.startDate} – ${x.endDate}`, x.venue, x.location].filter(Boolean).join(", ")}`),
    "",
    "## Works",
    "",
    ...works.map(
      (x) =>
        `- [${x.title}](${SITE}${artworkPath(x)}): ${[x.artistName, x.year, x.medium, x.dimensions, x.isSold ? "sold" : x.notForSale ? "not for sale" : x.priceDisplay === "문의" || x.priceDisplay === "비공개" ? "price on request" : undefined].filter(Boolean).join(", ")}`
    ),
    "",
    "## FAQ",
    "",
    ...FAQ.flatMap(({ q, a: answer }) => [`### ${q}`, "", answer, ""]),
  ];

  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
