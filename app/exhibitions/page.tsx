import { Metadata } from "next";
import Link from "next/link";
import { exhibitions as mockExhibitions, type Exhibition } from "@/lib/mockData";
import { supabase, mapDbExhibitionToExhibition } from "@/lib/supabase";
import { getBlurDataUrl } from "@/lib/blurUrl";
import { exhibitionPath } from "@/lib/exhibitionPath";
import { buildSeoMetadata, EXHIBITIONS_SEO } from "@/lib/seo";
import Bi from "@/components/Bi";
import FallbackImage from "@/components/FallbackImage";

// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

export const metadata: Metadata = buildSeoMetadata({ ...EXHIBITIONS_SEO, path: "/exhibitions" });

function formatDateRange(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
  const yearFmt = new Intl.DateTimeFormat("en-US", { year: "numeric" });
  return `${monthFmt.format(s)} – ${monthFmt.format(e)}, ${yearFmt.format(e)}`;
}

// ⚠️ Vercel 이미지 변환 한도 초과 상태 — 예전 카드와 같은 sizes를 써야 이미 변환된 이미지를 재사용함 (새 크기는 402로 깨질 수 있음)
const IMAGE_SIZES = "(max-width: 768px) 100vw, 50vw";

const STATUS_LABEL: Record<Exhibition["status"], { ko: string; en: string }> = {
  current: { ko: "진행 중", en: "Current" },
  upcoming: { ko: "예정", en: "Upcoming" },
  past: { ko: "지난 전시", en: "Past" },
};

// 장소명과 지역이 같으면 한 번만 (예: Mother Nature "Seoul, Korea")
const place = (ex: Exhibition) => [...new Set([ex.venue, ex.location].filter(Boolean))].join(" · ");

/** 가장 최신 전시 — 크게 */
function Featured({ ex }: { ex: Exhibition }) {
  return (
    <Link
      href={exhibitionPath(ex)}
      className="group grid md:grid-cols-12 gap-x-12 gap-y-8 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268042] focus-visible:ring-offset-8"
    >
      <div className={`relative overflow-hidden md:col-span-7 ${ex.orientation === "portrait" ? "aspect-[4/5]" : "aspect-[4/3] bg-[#F2F2F2]"}`}>
        <FallbackImage
          src={ex.coverImage}
          alt={ex.title}
          fill
          priority
          className={`group-hover:scale-[1.02] transition-transform duration-700 ease-out ${ex.orientation === "portrait" ? "object-contain" : "object-cover"}`}
          sizes={IMAGE_SIZES}
          placeholder="blur"
          blurDataURL={getBlurDataUrl(ex.coverImage)}
        />
      </div>
      <div className="md:col-span-5">
        <p className="text-xs tracking-[0.2em] uppercase text-[#268042]">
          <Bi {...STATUS_LABEL[ex.status]} /> · <Bi ko="최신 전시" en="Latest" />
        </p>
        <h2
          className="mt-4 text-4xl md:text-6xl font-bold uppercase text-black leading-[1.05] break-keep group-hover:text-[#268042] transition-colors duration-200"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          {ex.title}
        </h2>
        {ex.titleEn && (
          <p className="mt-2 text-lg md:text-xl font-bold uppercase text-[#5a9e72] leading-[1.1]" style={{ fontFamily: "var(--font-oswald)" }}>
            {ex.titleEn}
          </p>
        )}
        {ex.subtitleKo && <p className="mt-3 text-base text-[#4A4A4A] break-keep">{ex.subtitleKo}</p>}
        <dl className="mt-8 border-t border-[#EBEBEB] text-sm">
          <div className="grid grid-cols-[5rem_1fr] gap-4 py-3 border-b border-[#EBEBEB]">
            <dt className="text-[#9A9A9A]"><Bi ko="기간" en="Dates" /></dt>
            <dd className="text-[#1A1A1A]">{formatDateRange(ex.startDate, ex.endDate)}</dd>
          </div>
          {place(ex) && (
            <div className="grid grid-cols-[5rem_1fr] gap-4 py-3 border-b border-[#EBEBEB]">
              <dt className="text-[#9A9A9A]"><Bi ko="장소" en="Venue" /></dt>
              <dd className="text-[#1A1A1A]">{place(ex)}</dd>
            </div>
          )}
          <div className="grid grid-cols-[5rem_1fr] gap-4 py-3 border-b border-[#EBEBEB]">
            <dt className="text-[#9A9A9A]"><Bi ko="작가" en="Artists" /></dt>
            <dd className="text-[#1A1A1A] leading-relaxed">{ex.artists.join(", ")}</dd>
          </div>
        </dl>
        <span className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#268042] border-b border-[#268042] pb-1 group-hover:gap-3 transition-[gap] duration-200">
          <Bi ko="전시 보기" en="View exhibition" /> →
        </span>
      </div>
    </Link>
  );
}

/** 나머지 — 한 줄 목록 (작은 사진 | 제목 | 장소 | 기간) */
function Row({ ex }: { ex: Exhibition }) {
  return (
    <li className="border-b border-[#EBEBEB]">
      <Link
        href={exhibitionPath(ex)}
        className="group grid grid-cols-[5rem_1fr] md:grid-cols-[7rem_minmax(0,1.4fr)_minmax(0,1fr)_auto] gap-x-6 md:gap-x-10 gap-y-1 items-center py-7 md:py-9 md:px-4 hover:bg-[#FAFAFA] focus:outline-none focus-visible:bg-[#FAFAFA] transition-colors duration-200"
      >
        <div className="relative row-span-3 md:row-span-1 w-20 md:w-28 aspect-[4/3] overflow-hidden bg-[#F2F2F2]">
          <FallbackImage
            src={ex.coverImage}
            alt={ex.title}
            fill
            className="object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            sizes={IMAGE_SIZES}
            placeholder="blur"
            blurDataURL={getBlurDataUrl(ex.coverImage)}
          />
        </div>
        <div className="min-w-0">
          <p className="text-base md:text-lg text-[#1A1A1A] leading-snug break-keep group-hover:text-[#268042] transition-colors duration-200">{ex.title}</p>
          {ex.titleEn && <p className="mt-0.5 text-[13px] text-[#9A9A9A] uppercase tracking-[0.05em] truncate">{ex.titleEn}</p>}
        </div>
        <p className="text-sm text-[#8A8A8A] leading-relaxed break-keep">{place(ex) || ex.artists.slice(0, 3).join(", ")}</p>
        <p className="text-sm text-[#8A8A8A] md:text-right whitespace-nowrap">{formatDateRange(ex.startDate, ex.endDate)}</p>
      </Link>
    </li>
  );
}

function Section({ label, list }: { label: { ko: string; en: string }; list: Exhibition[] }) {
  if (list.length === 0) return null;
  return (
    <section className="mt-20 md:mt-28">
      <h2 className="pb-4 border-b border-[#1A1A1A] text-xs tracking-[0.2em] uppercase text-[#1A1A1A]">
        <Bi {...label} />
      </h2>
      <ul>{list.map((ex) => <Row key={ex.id} ex={ex} />)}</ul>
    </section>
  );
}

export default async function ExhibitionsPage() {
  const { data: dbExhibitions } = await supabase.from("exhibitions").select("*");
  const mappedDbExhibitions = dbExhibitions ? dbExhibitions.map(mapDbExhibitionToExhibition) : [];
  const exhibitions = mappedDbExhibitions.length > 0 ? mappedDbExhibitions : mockExhibitions;

  const byDate = (a: Exhibition, b: Exhibition) =>
    new Date(b.startDate).getTime() - new Date(a.startDate).getTime();

  const current  = exhibitions.filter(e => e.status === "current").sort(byDate);
  const upcoming = exhibitions.filter(e => e.status === "upcoming").sort(byDate);
  const past     = exhibitions.filter(e => e.status === "past").sort(byDate);

  // 가장 최신 하나만 크게: 진행 중 → 예정 → 지난 전시 순으로 첫 번째
  const featured = current[0] ?? upcoming[0] ?? past[0];
  const rest = (list: Exhibition[]) => list.filter((e) => e !== featured);

  return (
    <div className="bg-white -mb-24">{/* 푸터 위 mt-24 크림 띠를 흰색으로 덮음 */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-32 md:pt-24 md:pb-48">
        {/* 제목 — Shop·Insights와 같은 모양 */}
        <header>
          <p className="text-xs tracking-[0.2em] uppercase text-[#9A9A9A] mb-4">FOEM Exhibitions</p>
          <h1 className="text-6xl md:text-8xl font-bold uppercase text-black leading-[1.0]" style={{ fontFamily: "var(--font-oswald)" }}>
            Exhibitions
          </h1>
          <p className="text-sm text-[#4A4A4A] leading-relaxed max-w-2xl mt-6 break-keep">
            <Bi ko={EXHIBITIONS_SEO.intro} en={EXHIBITIONS_SEO.introEn} />
          </p>
        </header>

        {featured && (
          <div className="mt-16 md:mt-20">
            <Featured ex={featured} />
          </div>
        )}

        <Section label={{ ko: "진행 중인 전시", en: "Current" }} list={rest(current)} />
        <Section label={{ ko: "예정된 전시", en: "Upcoming" }} list={rest(upcoming)} />
        <Section label={{ ko: "지난 전시", en: "Past" }} list={rest(past)} />
      </div>
    </div>
  );
}
