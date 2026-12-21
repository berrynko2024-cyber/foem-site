import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { artFairs as mockArtFairs, type ArtFair } from "@/lib/mockData";
import { supabase, mapDbArtFairToArtFair } from "@/lib/supabase";
import { getBlurDataUrl } from "@/lib/blurUrl";
import { withResolvedStatus, artFairPath } from "@/lib/artFairStatus";
import { buildSeoMetadata, ART_FAIR_SEO } from "@/lib/seo";
import Bi from "@/components/Bi";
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

const STATUS_LABEL: Record<ArtFair["status"], string> = {
  upcoming: "Upcoming",
  current: "On Now",
  past: "Past",
};

const STATUS_ORDER: Record<ArtFair["status"], number> = {
  current: 0,
  upcoming: 1,
  past: 2,
};

function ArtFairCard({ fair }: { fair: ArtFair }) {
  return (
    <Link href={artFairPath(fair)} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#e8f0eb] mb-5">
        <Image
          src={fair.coverImage}
          alt={fair.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 50vw"
          placeholder="blur"
          blurDataURL={getBlurDataUrl(fair.coverImage)}
        />
        <div className="absolute top-3 left-3 bg-[#F6F4EB] text-[#268042] text-[10px] tracking-[0.15em] uppercase px-3 py-1">
          {STATUS_LABEL[fair.status]}
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
      </div>
      <p className="text-xs tracking-[0.15em] uppercase text-[#9A9A9A] mb-3">
        {fair.artists.length > 0 ? fair.artists.join(", ") : <Bi ko="참여 작가 추후 공개" en="Artists to be announced" />}
      </p>
      <h3
        className="text-3xl md:text-4xl font-bold uppercase text-[#268042] mb-3 leading-[1.1] group-hover:text-[#1a5c30] transition-colors"
        style={{ fontFamily: "var(--font-oswald)" }}
      >
        {fair.name}
      </h3>
      <p className="text-sm text-[#9A9A9A] mb-1">
        {fair.venue} · {fair.location}
        {fair.boothNumber && ` · Booth ${fair.boothNumber}`}
      </p>
      <p className="text-sm text-[#9A9A9A]">
        {fair.previewDate && `VIP Preview ${formatDate(fair.previewDate)} · `}
        {formatDateRange(fair.startDate, fair.endDate)}
      </p>
      {fair.description && (
        <p className="text-base text-[#4A4A4A] leading-relaxed mt-4 line-clamp-3">
          <Bi {...bilingual(fair.description)} />
        </p>
      )}
      {fair.artworkIds && fair.artworkIds.length > 0 && (
        <p className="text-[11px] tracking-[0.1em] uppercase text-[#268042] mt-3 group-hover:text-[#1a5c30] transition-colors">
          {fair.artworkIds.length} works presented →
        </p>
      )}
    </Link>
  );
}

function FeaturedFairCard({ fair }: { fair: ArtFair }) {
  return (
    <Link href={artFairPath(fair)} className="group block mb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden bg-[#e8f0eb] order-1 md:order-none">
          <Image
            src={fair.coverImage}
            alt={fair.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 60vw"
            priority
            placeholder="blur"
            blurDataURL={getBlurDataUrl(fair.coverImage)}
          />
          <div className="absolute top-3 left-3 bg-[#268042] text-[#F6F4EB] text-[10px] tracking-[0.15em] uppercase px-3 py-1">
            {STATUS_LABEL[fair.status]}
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-[#9A9A9A] mb-3">
            {fair.artists.length > 0 ? fair.artists.join(", ") : <Bi ko="참여 작가 추후 공개" en="Artists to be announced" />}
          </p>
          <h2
            className="text-4xl md:text-6xl font-bold uppercase text-[#268042] mb-4 leading-[1.05] group-hover:text-[#1a5c30] transition-colors"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            {fair.name}
          </h2>
          <p className="text-sm text-[#4A4A4A] mb-1">
            {fair.venue} · {fair.location}
            {fair.boothNumber && ` · Booth ${fair.boothNumber}`}
          </p>
          <p className="text-sm text-[#9A9A9A] mb-5">
            {fair.previewDate && `VIP Preview ${formatDate(fair.previewDate)} · `}
            {formatDateRange(fair.startDate, fair.endDate)}
          </p>
          {fair.description && (
            <p className="text-base text-[#4A4A4A] leading-relaxed mb-5 line-clamp-4">
              <Bi {...bilingual(fair.description)} />
            </p>
          )}
          <span className="text-[11px] tracking-[0.15em] uppercase text-[#268042] border-b border-[#268042] pb-0.5 group-hover:text-[#1a5c30] group-hover:border-[#1a5c30] transition-colors">
            {fair.artworkIds && fair.artworkIds.length > 0
              ? `View ${fair.artworkIds.length} works presented →`
              : "View the booth →"}
          </span>
        </div>
      </div>
    </Link>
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

  // 진행 중이거나 임박한 페어가 있으면 첫 번째를 대형 피처 카드로 분리
  const featured =
    sorted[0] && (sorted[0].status === "current" || sorted[0].status === "upcoming")
      ? sorted[0]
      : null;
  const rest = featured ? sorted.slice(1) : sorted;

  return (
    <div className="bg-[#F6F4EB] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">

        <div className="mb-14">
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-4">
            FOEM
          </p>
          <h1
            className="text-6xl md:text-8xl font-bold uppercase text-[#1A1A1A] leading-[1.0]"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Art Fair
          </h1>
          <p className="text-sm text-[#4A4A4A] leading-relaxed max-w-2xl mt-6">
            <Bi ko={ART_FAIR_SEO.intro} en={ART_FAIR_SEO.introEn} />
          </p>
        </div>

        {featured && <FeaturedFairCard fair={featured} />}

        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            {rest.map((fair) => (
              <ArtFairCard key={fair.id} fair={fair} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
