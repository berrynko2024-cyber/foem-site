import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { artworks, artists as mockArtists, artistVideos, artFairs as mockArtFairs, type ArtistVideo } from "@/lib/mockData";
import VideoGrid from "@/components/VideoGrid";
import WorksGrid from "@/components/WorksGrid";
import MailingListForm from "@/components/MailingListForm";
import LineupComingSoon from "@/components/LineupComingSoon";
import { supabase, mapDbArtworkToArtwork, mapDbArtistToArtist, mapDbArtFairToArtFair } from "@/lib/supabase";
import { getBlurDataUrl } from "@/lib/blurUrl";
import { pickHighlightFair, artFairPath } from "@/lib/artFairStatus";
import { buildSeoMetadata, HOME_SEO } from "@/lib/seo";
import { withLiveWorkCounts, formatWorkCount } from "@/lib/workCounts";
import Bi from "@/components/Bi";

// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

export const metadata: Metadata = buildSeoMetadata({ ...HOME_SEO, path: "" });

// 오늘의 추천 영상 — 고화질 썸네일(thumbnail 지정) 있는 영상 중 작가당 1개, 한국 날짜 기준으로 매일 순환
function pickTodaysVideoId(videos: ArtistVideo[]): string | undefined {
  const pool = videos.filter(
    (v, i, all) => v.thumbnail && all.findIndex((x) => x.thumbnail && x.artistId === v.artistId) === i
  );
  if (pool.length === 0) return undefined;
  const kstDay = Math.floor((Date.now() + 9 * 60 * 60 * 1000) / 86_400_000);
  return pool[kstDay % pool.length].id;
}

export default async function HomePage() {
  // Supabase에서 artworks 목록 조회
  const { data: dbArtworks } = await supabase
    .from("artworks")
    .select("*")
    .order("created_at", { ascending: false });

  // DB 데이터 매핑, 비어있으면 fallback으로 mockData 사용
  const mappedDbArtworks = dbArtworks ? dbArtworks.map(mapDbArtworkToArtwork) : [];
  const finalArtworks = mappedDbArtworks.length > 0 ? mappedDbArtworks : artworks;

  const galleryItems = finalArtworks.filter(a => a && a.images && a.images[0] && a.images[0].startsWith('/artworks/'));

  // Supabase에서 artists 목록 조회
  const { data: dbArtists } = await supabase.from("artists").select("*").order("id", { ascending: true });
  const mappedDbArtists = dbArtists ? dbArtists.map(mapDbArtistToArtist) : [];
  const featuredArtists = withLiveWorkCounts(
    mappedDbArtists.length > 0 ? mappedDbArtists : mockArtists,
    finalArtworks
  );

  // Supabase에서 art fair 목록 조회 → 지금 강조할 페어 하나 선택 (진행 중 우선, 없으면 임박한 예정)
  const { data: dbArtFairs } = await supabase.from("art_fairs").select("*");
  const mappedDbArtFairs = dbArtFairs ? dbArtFairs.map(mapDbArtFairToArtFair) : [];
  const highlightFair = pickHighlightFair(
    mappedDbArtFairs.length > 0 ? mappedDbArtFairs : mockArtFairs
  );
  const fairDateRange = highlightFair
    ? (() => {
        const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
        const yr = new Intl.DateTimeFormat("en-US", { year: "numeric" });
        const s = new Date(highlightFair.startDate);
        const e = new Date(highlightFair.endDate);
        return `${fmt.format(s)} – ${fmt.format(e)}, ${yr.format(e)}`;
      })()
    : "";

  const todaysPickVideoId = pickTodaysVideoId(artistVideos);

  return (
    <div>
      {/* 구글 검색 썸네일로 로고를 쓰도록 대표 이미지 명시 (보장은 아님, 구글이 최종 선택) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: HOME_SEO.title,
            description: HOME_SEO.description,
            url: "https://www.foem.co.kr",
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: "https://www.foem.co.kr/og-main.png",
              width: 2172,
              height: 1258,
            },
            image: "https://www.foem.co.kr/og-main.png",
          }),
        }}
      />
      {/* Hero — fullscreen centered typography */}
      <section className="min-h-[calc(100vh-56px)] flex flex-col items-center justify-center px-6 text-center">
        {/* Main title */}
        <h1
          className="text-[38vw] md:text-[32vw] leading-[0.88] uppercase text-[#268042] text-center"
          style={{
            fontFamily: "var(--font-oswald)",
            letterSpacing: "-0.03em",
          }}
        >
          FOEM
        </h1>

        {/* Bottom subtitle */}
        <p
          className="text-[11px] md:text-[13px] tracking-[0.5em] uppercase text-[#268042] mt-12 md:mt-16"
          style={{ fontFamily: "var(--font-inter)", fontWeight: 700 }}
        >
          FIELD OF EMOTIONS
        </p>
      </section>

      {/* Art Fair highlight — 진행 중이거나 임박한 페어가 있을 때만 노출 */}
      {highlightFair && (
        <section className="border-t border-b border-[#d4e8da] bg-[#F6F4EB]">
          <div className="max-w-7xl mx-auto px-6 py-14 md:py-20">
            <Link href={artFairPath(highlightFair)} className="group block">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center">
                <div className="flex justify-center md:justify-start">
                  {highlightFair.bannerImage ? (
                    // 가로 배너: 원본 비율 그대로, 배경색 없이 칸 너비에 맞춤
                    <div className="w-full overflow-hidden">
                      <Image
                        src={highlightFair.bannerImage}
                        alt={highlightFair.name}
                        width={0}
                        height={0}
                        style={{ width: "100%", height: "auto" }}
                        className="transition-transform duration-700 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 90vw, 600px"
                      />
                    </div>
                  ) : (
                    <div className="relative w-full max-w-[360px] md:max-w-[420px] aspect-[4/5] overflow-hidden bg-[#e8f0eb]">
                      <Image
                        src={highlightFair.coverImage}
                        alt={highlightFair.name}
                        fill
                        className="object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                        sizes="(max-width: 768px) 90vw, 420px"
                        placeholder="blur"
                        blurDataURL={getBlurDataUrl(highlightFair.coverImage)}
                      />
                    </div>
                  )}
                </div>
                <div>
                  <p
                    className="text-[10px] tracking-[0.3em] uppercase text-[#268042] mb-4"
                    style={{ fontFamily: "var(--font-inter)", fontWeight: 700 }}
                  >
                    {highlightFair.status === "current" ? "FOEM · On Now" : "FOEM · Art Fair"}
                  </p>
                  <h2
                    className="text-3xl md:text-5xl font-bold uppercase text-[#268042] leading-[1.05] mb-4"
                    style={{ fontFamily: "var(--font-oswald)" }}
                  >
                    {highlightFair.name}
                  </h2>
                  <p className="text-sm text-[#5a9e72] mb-1">
                    {highlightFair.venue} · {highlightFair.location}
                    {highlightFair.boothNumber && ` · Booth ${highlightFair.boothNumber}`}
                  </p>
                  <p className="text-sm text-[#5a9e72] mb-6">{fairDateRange}</p>
                  <span className="text-xs tracking-[0.15em] uppercase text-[#268042] border-b border-[#268042] pb-0.5 group-hover:text-[#1a5c30] group-hover:border-[#1a5c30] transition-colors">
                    View the booth →
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* 히어로·아트페어 아래 전부: 2027 라인업 준비 중 블러 (components/LineupComingSoon.tsx에서 끄기) */}
      <LineupComingSoon>
      {/* Video Grid */}
      <VideoGrid videos={artistVideos} featuredId={todaysPickVideoId} />

      {/* Curated Works Grid */}
      <section className="max-w-[1440px] mx-auto px-6 pb-24 md:pb-36">
        <div className="flex items-end justify-between mb-12">
          <h2
            className="text-3xl md:text-4xl font-normal text-[#268042]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Works
          </h2>
          <Link
            href="/shop"
            className="text-xs tracking-[0.15em] uppercase text-[#5a9e72] hover:text-[#268042] transition-colors duration-200"
          >
            Shop all →
          </Link>
        </div>

        <WorksGrid items={galleryItems} />
      </section>

      {/* Artists Section */}
      <section className="border-t border-[#d4e8da]">
        <div className="max-w-[1440px] mx-auto px-6 py-24 md:py-32">
          <div className="flex items-end justify-between mb-12">
            <h2
              className="text-3xl md:text-4xl font-normal text-[#268042]"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              The artists
            </h2>
            <Link
              href="/artists"
              className="text-xs tracking-[0.15em] uppercase text-[#5a9e72] hover:text-[#268042] transition-colors duration-200"
            >
              All artists →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArtists.map((artist) => (
              <Link key={artist.id} href={`/artists/${artist.slug}`} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e8f0eb] mb-4">
                  <Image
                    src={artist.photo}
                    alt={artist.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    placeholder="blur"
                    blurDataURL={getBlurDataUrl(artist.photo)}
                  />
                </div>
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#5a9e72] mb-1">
                  {formatWorkCount(artist.artworkCount, artist.availableCount)}
                </p>
                <h3
                  className="text-xl font-normal text-[#268042]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {artist.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-2xl">
          <p
            className="text-2xl md:text-3xl font-normal text-[#268042] leading-relaxed"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            <Bi
              ko="“포엠의 모든 작품은 원화입니다. 손으로 만들고, 감정으로 빚고, 의도를 담아 전합니다.”"
              en="“Every work on FOEM is an original — made by hand, shaped by feeling, carried by intention.”"
            />
          </p>
          <div className="mt-8 h-px w-16 bg-[#268042]" />
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-[#d4e8da]">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-end">
            <div>
              <p
                className="text-[10px] tracking-[0.3em] uppercase text-[#5a9e72] mb-4"
                style={{ fontFamily: "var(--font-inter)", fontWeight: 700 }}
              >
                Newsletter
              </p>
              <h2
                className="text-3xl md:text-4xl font-normal text-[#268042] leading-snug"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Stay in the field.
              </h2>
            </div>
            <div>
              <p
                className="text-sm text-[#5a9e72] leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                <Bi
                  ko="새 작품과 작가 이야기, 아트페어 소식을 메일로 보내드립니다."
                  en={<>New works, artist stories, and art fair updates —<br className="hidden md:block" /> delivered to your inbox.</>}
                />
              </p>
              <MailingListForm />
            </div>
          </div>
        </div>
      </section>
      </LineupComingSoon>
    </div>
  );
}
