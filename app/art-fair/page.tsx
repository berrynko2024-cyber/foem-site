import { Metadata } from "next";
import Link from "next/link";
import { artFairs as mockArtFairs, type ArtFair } from "@/lib/mockData";
import { supabase, mapDbArtFairToArtFair } from "@/lib/supabase";
import { getBlurDataUrl } from "@/lib/blurUrl";
import { withResolvedStatus, artFairPath } from "@/lib/artFairStatus";
import { buildSeoMetadata, ART_FAIR_SEO } from "@/lib/seo";
import Bi from "@/components/Bi";
import FallbackImage from "@/components/FallbackImage";
import { bilingual } from "@/lib/translations";

// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

export const metadata: Metadata = buildSeoMetadata({ ...ART_FAIR_SEO, path: "/art-fair" });

function formatDateRange(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
  const yearFmt = new Intl.DateTimeFormat("en-US", { year: "numeric" });
  return `${monthFmt.format(s)} – ${monthFmt.format(e)}, ${yearFmt.format(e)}`;
}

function formatDate(date: string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(d);
}

const STATUS_LABEL: Record<ArtFair["status"], { ko: string; en: string }> = {
  upcoming: { ko: "예정", en: "Upcoming" },
  current: { ko: "진행 중", en: "On Now" },
  past: { ko: "지난 아트페어", en: "Past" },
};

const STATUS_ORDER: Record<ArtFair["status"], number> = {
  current: 0,
  upcoming: 1,
  past: 2,
};

// 장소명과 지역이 같으면 한 번만
const place = (fair: ArtFair) => [...new Set([fair.venue, fair.location].filter(Boolean))].join(" · ");

const artistsText = (fair: ArtFair) =>
  fair.artists.length > 0 ? fair.artists.join(", ") : <Bi ko="참여 작가 추후 공개" en="Artists to be announced" />;

/** 가장 최신 아트페어 — 크게 (이미지 sizes는 예전 값 유지: Vercel 이미지 변환 한도 초과 상태라 새 크기는 402로 깨질 수 있음) */
function Featured({ fair }: { fair: ArtFair }) {
  const rows: { label: { ko: string; en: string }; value: React.ReactNode }[] = [
    {
      label: { ko: "기간", en: "Dates" },
      value: (
        <>
          {formatDateRange(fair.startDate, fair.endDate)}
          {fair.previewDate && <span className="text-[#9A9A9A]"> · VIP Preview {formatDate(fair.previewDate)}</span>}
        </>
      ),
    },
    { label: { ko: "장소", en: "Venue" }, value: <>{place(fair)}{fair.boothNumber && ` · Booth ${fair.boothNumber}`}</> },
    { label: { ko: "작가", en: "Artists" }, value: artistsText(fair) },
  ];
  return (
    <Link
      href={artFairPath(fair)}
      className="group grid md:grid-cols-12 gap-x-12 gap-y-8 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268042] focus-visible:ring-offset-8"
    >
      <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden bg-[#F2F2F2] md:col-span-7">
        <FallbackImage
          src={fair.coverImage}
          alt={fair.name}
          fill
          priority
          className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
          sizes="(max-width: 768px) 100vw, 60vw"
          placeholder="blur"
          blurDataURL={getBlurDataUrl(fair.coverImage)}
        />
      </div>
      <div className="md:col-span-5">
        <p className="text-xs tracking-[0.2em] uppercase text-[#268042]">
          <Bi {...STATUS_LABEL[fair.status]} /> · <Bi ko="최신 아트페어" en="Latest" />
        </p>
        <h2
          className="mt-4 text-4xl md:text-6xl font-bold uppercase text-black leading-[1.05] break-keep group-hover:text-[#268042] transition-colors duration-200"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          {fair.name}
        </h2>
        {fair.description && (
          <p className="mt-5 text-base text-[#4A4A4A] leading-relaxed line-clamp-4 break-keep">
            <Bi {...bilingual(fair.description)} />
          </p>
        )}
        <dl className="mt-8 border-t border-[#EBEBEB] text-sm">
          {rows.map((r) => (
            <div key={r.label.en} className="grid grid-cols-[5rem_1fr] gap-4 py-3 border-b border-[#EBEBEB]">
              <dt className="text-[#9A9A9A]"><Bi {...r.label} /></dt>
              <dd className="text-[#1A1A1A] leading-relaxed">{r.value}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#268042] border-b border-[#268042] pb-1 group-hover:gap-3 transition-[gap] duration-200">
          {fair.artworkIds && fair.artworkIds.length > 0 ? (
            <Bi ko={`출품작 ${fair.artworkIds.length}점 보기`} en={`View ${fair.artworkIds.length} works`} />
          ) : (
            <Bi ko="부스 보기" en="View the booth" />
          )}{" "}
          →
        </span>
      </div>
    </Link>
  );
}

/** 나머지 — 한 줄 목록 (작은 사진 | 이름 | 장소 | 기간) */
function Row({ fair }: { fair: ArtFair }) {
  return (
    <li className="border-b border-[#EBEBEB]">
      <Link
        href={artFairPath(fair)}
        className="group grid grid-cols-[5rem_1fr] md:grid-cols-[7rem_minmax(0,1.4fr)_minmax(0,1fr)_auto] gap-x-6 md:gap-x-10 gap-y-1 items-center py-7 md:py-9 md:px-4 hover:bg-[#FAFAFA] focus:outline-none focus-visible:bg-[#FAFAFA] transition-colors duration-200"
      >
        <div className="relative row-span-3 md:row-span-1 w-20 md:w-28 aspect-[4/3] overflow-hidden bg-[#F2F2F2]">
          <FallbackImage
            src={fair.coverImage}
            alt={fair.name}
            fill
            className="object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            sizes="(max-width: 768px) 100vw, 50vw"
            placeholder="blur"
            blurDataURL={getBlurDataUrl(fair.coverImage)}
          />
        </div>
        <div className="min-w-0">
          <p className="text-base md:text-lg text-[#1A1A1A] leading-snug break-keep group-hover:text-[#268042] transition-colors duration-200">{fair.name}</p>
          {fair.artworkIds && fair.artworkIds.length > 0 && (
            <p className="mt-0.5 text-[13px] text-[#9A9A9A]">
              <Bi ko={`출품작 ${fair.artworkIds.length}점`} en={`${fair.artworkIds.length} works`} />
            </p>
          )}
        </div>
        <p className="text-sm text-[#8A8A8A] leading-relaxed break-keep">
          {place(fair)}
          {fair.boothNumber && ` · Booth ${fair.boothNumber}`}
        </p>
        <p className="text-sm text-[#8A8A8A] md:text-right whitespace-nowrap">{formatDateRange(fair.startDate, fair.endDate)}</p>
      </Link>
    </li>
  );
}

function Section({ label, list }: { label: { ko: string; en: string }; list: ArtFair[] }) {
  if (list.length === 0) return null;
  return (
    <section className="mt-20 md:mt-28">
      <h2 className="pb-4 border-b border-[#1A1A1A] text-xs tracking-[0.2em] uppercase text-[#1A1A1A]">
        <Bi {...label} />
      </h2>
      <ul>{list.map((f) => <Row key={f.id} fair={f} />)}</ul>
    </section>
  );
}

export default async function ArtFairPage() {
  const { data: dbArtFairs } = await supabase.from("art_fairs").select("*");
  const mappedDbArtFairs = dbArtFairs ? dbArtFairs.map(mapDbArtFairToArtFair) : [];
  const rawArtFairs = mappedDbArtFairs.length > 0 ? mappedDbArtFairs : mockArtFairs;
  const artFairs = withResolvedStatus(rawArtFairs);

  const sorted = [...artFairs].sort((a, b) => {
    const statusDiff = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
    if (statusDiff !== 0) return statusDiff;
    return b.startDate.localeCompare(a.startDate);
  });

  // 가장 최신 하나만 크게: 진행 중 → 예정 → 지난 순으로 첫 번째
  const featured = sorted[0];
  const rest = sorted.slice(1);
  const by = (st: ArtFair["status"]) => rest.filter((f) => f.status === st);

  return (
    <div className="bg-white -mb-24">{/* 푸터 위 mt-24 크림 띠를 흰색으로 덮음 */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-32 md:pt-24 md:pb-48">
        {/* 제목 — Shop·Insights·Exhibitions와 같은 모양 */}
        <header>
          <p className="text-xs tracking-[0.2em] uppercase text-[#9A9A9A] mb-4">FOEM Art Fair</p>
          <h1 className="text-6xl md:text-8xl font-bold uppercase text-black leading-[1.0]" style={{ fontFamily: "var(--font-oswald)" }}>
            Art Fair
          </h1>
          <p className="text-sm text-[#4A4A4A] leading-relaxed max-w-2xl mt-6 break-keep">
            <Bi ko={ART_FAIR_SEO.intro} en={ART_FAIR_SEO.introEn} />
          </p>
        </header>

        {featured && (
          <div className="mt-16 md:mt-20">
            <Featured fair={featured} />
          </div>
        )}

        <Section label={{ ko: "진행 중인 아트페어", en: "On Now" }} list={by("current")} />
        <Section label={{ ko: "예정된 아트페어", en: "Upcoming" }} list={by("upcoming")} />
        <Section label={{ ko: "지난 아트페어", en: "Past" }} list={by("past")} />
      </div>
    </div>
  );
}
