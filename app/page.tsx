import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArtistPairs from "@/components/ArtistPairs";
import Bi from "@/components/Bi";
import LoopClip from "@/components/LoopClip";
import WorksGrid from "@/components/WorksGrid";
import { artFairPath, pickHighlightFair } from "@/lib/artFairStatus";
import { getBlurDataUrl } from "@/lib/blurUrl";
import { artFairs as mockArtFairs, artists as mockArtists, artworks as mockArtworks } from "@/lib/mockData";
import { supabase, mapDbArtFairToArtFair, mapDbArtistToArtist, mapDbArtworkToArtwork, ARTWORK_PUBLIC_COLUMNS } from "@/lib/supabase";
import { artistLabelKo, buildSeoMetadata, HOME_SEO } from "@/lib/seo";
import { byArtistId } from "@/lib/artistOrder";
import { INSIGHTS, insightPath } from "@/lib/insights";
import { formatWorkCount, withLiveWorkCounts } from "@/lib/workCounts";

// 2027 리뉴얼 메인 (2026-12-23 공개). 이전 메인은 git 커밋 aec0a2c의 app/page.tsx
// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

export const metadata: Metadata = buildSeoMetadata({ ...HOME_SEO, path: "" });

const FILM = { src: "/about/film-v2.mp4", poster: "/about/film-v2.jpg", label: "포엠 작가들의 작업 장면을 이어 붙인 영상" };
const oswald = { fontFamily: "var(--font-oswald)" };
const linkClass =
  "inline-block text-sm font-semibold text-[#268042] border-b border-[#268042] pb-0.5 hover:opacity-60 active:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#268042] transition-opacity duration-200";

/** FOEM 글자 안에서 영상이 움직임 */
function HeroLettersFilm() {
  return (
    <section className="h-[calc(100svh-56px)] pb-16 flex flex-col justify-center overflow-hidden">
      <h1 className="sr-only">FOEM — Field of Emotions</h1>
      <div className="relative w-full max-w-[calc((100svh-120px)*1000/440)] mx-auto aspect-[1000/440]">
        <LoopClip {...FILM} controlClass="top-full mt-6 right-5 md:right-8 bg-[#268042] hover:bg-[#1c6333] active:bg-[#144a26]" />
        <svg viewBox="0 0 1000 440" className="absolute -inset-px w-[calc(100%+2px)] h-[calc(100%+2px)] pointer-events-none" aria-hidden="true">
          <defs>
            <mask id="foem-letters">
              <rect width="1000" height="440" fill="#fff" />
              <text x="500" y="410" textAnchor="middle" textLength="960" lengthAdjust="spacingAndGlyphs" fontSize="470" fontWeight="700" fill="#000" style={oswald}>FOEM</text>
            </mask>
          </defs>
          <rect width="1000" height="440" fill="#F6F4EB" mask="url(#foem-letters)" />
        </svg>
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [{ data: dbArtworks }, { data: dbFairs }, { data: dbArtists }] = await Promise.all([
    supabase.from("artworks").select(ARTWORK_PUBLIC_COLUMNS).order("created_at", { ascending: false }),
    supabase.from("art_fairs").select("*"),
    supabase.from("artists").select("*").order("id", { ascending: true }),
  ]);
  // DB에 아직 없는 새 작가(mockData에만 있는 작가)도 함께 보여준다 (DB 조회 실패 시 대비)
  const dbArtistList = dbArtists?.length ? dbArtists.map(mapDbArtistToArtist) : mockArtists;
  const newArtists = mockArtists.filter((m) => !dbArtistList.some((a) => a.slug === m.slug));
  const allWorks = [
    ...mockArtworks.filter((w) => newArtists.some((a) => a.id === w.artistId)).reverse(),
    ...(dbArtworks?.length ? dbArtworks.map(mapDbArtworkToArtwork) : mockArtworks),
  ];
  // 처음 보이는 8점이 한 작가로 채워지지 않게 작가별로 한 점씩 번갈아 놓는다
  const seen = new Map<string, number>();
  const works = allWorks
    .filter((w) => w.images?.[0]?.startsWith("/artworks/"))
    .map((work) => {
      const turn = seen.get(work.artistId) ?? 0;
      seen.set(work.artistId, turn + 1);
      return { work, turn };
    })
    .sort((a, b) => a.turn - b.turn)
    .map((x) => x.work);
  const artists = withLiveWorkCounts([...dbArtistList, ...newArtists].sort(byArtistId), allWorks);
  const fair = pickHighlightFair(dbFairs?.length ? dbFairs.map(mapDbArtFairToArtFair) : mockArtFairs);
  const day = (d: string, locale: string) =>
    new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(d));

  // 글이 메인에서 한 번에 열리도록 최신 글은 크게, 그다음 글들은 제목으로 직접 연결한다 (목록만 거치면 두 단계가 됨)
  const [latest, ...older] = INSIGHTS.slice(0, 6);

  return (
    <div className="bg-[#F6F4EB]">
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
      <HeroLettersFilm />
      <ArtistPairs />

      {fair && (
        <section className="border-t border-[#d4e8da] px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-x-px gap-y-10 items-center">
          <Link href={artFairPath(fair)} className="block hover:opacity-90 transition-opacity duration-200">
            <Image
              src={fair.bannerImage || fair.coverImage}
              alt={fair.name}
              width={0}
              height={0}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="w-full h-auto"
            />
          </Link>
          <div className="md:pl-8">
            <h2 className="uppercase font-bold text-4xl md:text-6xl text-[#268042] leading-[1.05]" style={oswald}>{fair.name}</h2>
            <p className="mt-5 text-base text-[#4A4A4A]">{fair.venue}, {fair.location}</p>
            <Bi
              as="p"
              className="mt-1 text-base text-[#4A4A4A]"
              ko={`${day(fair.startDate, "ko-KR")} – ${day(fair.endDate, "ko-KR")}`}
              en={`${day(fair.startDate, "en-US")} – ${day(fair.endDate, "en-US")}`}
            />
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              <Link href={artFairPath(fair)} className={linkClass}><Bi ko="아트페어 보기" en="View the fair" /></Link>
              {fair.slug !== "positions-berlin-2026" && (
                <Link href="/art-fair/positions-berlin-2026" className={linkClass}>
                  <Bi ko="지난 참가: 포지션스 베를린 2026" en="Previous fair: POSITIONS Berlin 2026" />
                </Link>
              )}
            </p>
          </div>
        </section>
      )}

      {/* 작가 프로필 */}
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
            {artists.map((artist) => (
              <Link key={artist.id} href={`/artists/${artist.slug}`} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e8f0eb] mb-4">
                  <Image
                    src={artist.photo}
                    alt={artist.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-500"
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
                  {artistLabelKo(artist.slug) && (
                    <span lang="ko" className="ml-2 text-sm" style={{ fontFamily: "var(--font-body)" }}>{artistLabelKo(artist.slug)}</span>
                  )}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#d4e8da] px-5 md:px-8 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-3xl md:text-4xl text-[#268042]" style={{ fontFamily: "var(--font-playfair)" }}>Works</h2>
          <Link href="/shop" className={linkClass}><Bi ko="작품 모두 보기" en="Shop all works" /></Link>
        </div>
        <WorksGrid items={works} />
      </section>

      <section className="border-t border-[#d4e8da] px-5 md:px-8 py-20 md:py-28">
        <div className="flex items-end justify-between mb-12">
          <h2 className="text-3xl md:text-4xl text-[#268042]" style={{ fontFamily: "var(--font-playfair)" }}>Insights</h2>
          <Link href="/insights" className={linkClass}><Bi ko="글 모두 보기" en="All insights" /></Link>
        </div>
        <div className="grid md:grid-cols-2 gap-x-px gap-y-8 items-center">
          <Link href={insightPath(latest)} tabIndex={-1} aria-hidden="true" className="block hover:opacity-90 transition-opacity duration-200">
            <Image src={latest.cover.src} alt={latest.cover.alt.ko} width={latest.cover.width} height={latest.cover.height} unoptimized className="w-full h-auto" />
          </Link>
          <div className="md:pl-8 max-w-xl break-keep">
            <h3 className="text-2xl md:text-4xl font-semibold leading-snug text-[#268042]" style={{ fontFamily: "var(--font-body)" }}>
              <Link href={insightPath(latest)} className="hover:opacity-70 transition-opacity duration-200"><Bi {...latest.title} /></Link>
            </h3>
            <Bi as="p" className="mt-4 text-base text-[#4A4A4A] leading-relaxed" {...latest.lead} />
            {older.length > 0 && (
              <ul className="mt-10 border-t border-[#d4e8da]">
                {older.map((x) => (
                  <li key={x.slug} className="border-b border-[#d4e8da]">
                    <Link href={insightPath(x)} className="block py-4 text-base text-[#268042] hover:opacity-70 transition-opacity duration-200"><Bi {...x.title} /></Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
