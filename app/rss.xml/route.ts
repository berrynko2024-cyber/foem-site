import { artFairs as mockArtFairs, exhibitions as mockExhibitions } from "@/lib/mockData";
import { supabase, mapDbArtFairToArtFair, mapDbExhibitionToExhibition } from "@/lib/supabase";
import { artFairPath } from "@/lib/artFairStatus";
import { ART_FAIR_PROFILE } from "@/lib/artFairProfile";
import { exhibitionPath } from "@/lib/exhibitionPath";
import { INSIGHTS, insightPath } from "@/lib/insights";
import { SITE } from "@/lib/structuredData";

// 네이버 서치어드바이저 등에 제출하는 RSS. Insights 글 + 전시 + 아트페어 소식. DB에서 자동으로 만들어진다.
export const revalidate = 3600;

type Item = { title: string; link: string; description: string; date?: string; category: string; image?: string };

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const abs = (p: string) => (p.startsWith("http") ? p : `${SITE}${p}`);
// 시작 전 행사는 날짜를 넣지 않는다 (미래 날짜 글로 보이지 않게)
const pastDate = (d: string) => (d && d <= new Date().toISOString().slice(0, 10) ? d : undefined);
const rfc822 = (d: string) => new Date(`${d}T09:00:00+09:00`).toUTCString();

export async function GET() {
  const [f, e] = await Promise.all([supabase.from("art_fairs").select("*"), supabase.from("exhibitions").select("*")]);
  const fairs = f.data?.length ? f.data.map(mapDbArtFairToArtFair) : mockArtFairs;
  const exhibitions = e.data?.length ? e.data.map(mapDbExhibitionToExhibition) : mockExhibitions;

  const items: Item[] = [
    ...INSIGHTS.map((x) => ({
      title: x.title.ko,
      link: abs(insightPath(x)),
      description: x.description,
      date: x.date,
      category: `Insights · ${x.category.ko}`,
      image: abs(x.shareImage),
    })),
    ...exhibitions.map((x) => ({
      title: [x.title, x.subtitleKo].filter(Boolean).join(" · "),
      link: abs(exhibitionPath(x)),
      description: [x.titleEn, `${x.startDate} ~ ${x.endDate}`, x.artists.length ? `참여 작가: ${x.artists.join(", ")}` : ""]
        .filter(Boolean)
        .join(" / "),
      date: pastDate(x.startDate),
      category: "전시",
      image: x.coverImage ? abs(x.coverImage) : undefined,
    })),
    ...fairs.map((x) => {
      const profile = x.slug ? ART_FAIR_PROFILE[x.slug] : undefined;
      return {
        title: profile?.title ?? x.name,
        link: abs(artFairPath(x)),
        description:
          profile?.description ??
          [`${x.venue}, ${x.location}`, `${x.startDate} ~ ${x.endDate}`, x.boothNumber ? `Booth ${x.boothNumber}` : ""]
            .filter(Boolean)
            .join(" / "),
        date: pastDate(x.startDate),
        category: "아트페어",
        image: x.coverImage ? abs(x.coverImage) : undefined,
      };
    }),
  ].sort((a, b) => (b.date ?? "9999").localeCompare(a.date ?? "9999"));

  const latest = items.find((i) => i.date)?.date;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>FOEM 포엠 | 컨템포러리 아트 갤러리</title>
<link>${SITE}</link>
<description>한국 동시대 작가를 세계에 소개하는 서울의 컨템포러리 아트 갤러리 포엠(FOEM)의 글, 전시, 아트페어 소식</description>
<language>ko</language>
<atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
${latest ? `<lastBuildDate>${rfc822(latest)}</lastBuildDate>\n` : ""}${items
    .map(
      (i) => `<item>
<title>${esc(i.title)}</title>
<link>${esc(i.link)}</link>
<guid isPermaLink="true">${esc(i.link)}</guid>
<description>${esc(i.description)}</description>
<category>${esc(i.category)}</category>
${i.date ? `<pubDate>${rfc822(i.date)}</pubDate>\n` : ""}${i.image ? `<enclosure url="${esc(i.image)}" type="${i.image.endsWith(".png") ? "image/png" : i.image.endsWith(".webp") ? "image/webp" : "image/jpeg"}" length="0" />\n` : ""}</item>`,
    )
    .join("\n")}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
