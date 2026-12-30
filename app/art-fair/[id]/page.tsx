import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { artFairs as mockArtFairs, getArtworkById } from "@/lib/mockData";
import { supabase, mapDbArtFairToArtFair, mapDbArtworkToArtwork, ARTWORK_PUBLIC_COLUMNS } from "@/lib/supabase";
import { getBlurDataUrl } from "@/lib/blurUrl";
import { resolveArtFairStatus, withResolvedStatus, artFairPath } from "@/lib/artFairStatus";
import { artworkPath } from "@/lib/artworkPath";
import Bi from "@/components/Bi";
import MemberPrice from "@/components/MemberPrice";
import { bilingual } from "@/lib/translations";
import { ARTIST_SEO, buildSeoMetadata } from "@/lib/seo";
import { ART_FAIR_PROFILE } from "@/lib/artFairProfile";
import { SITE, ORG_REF, artFairSummaryKo, jsonLdString } from "@/lib/structuredData";

// URL 세그먼트는 slug(positions-berlin-2026) 또는 예전 id(f9) 둘 다 받는다 — id로 오면 slug 주소로 308 이동
type Props = { params: Promise<{ id: string }> };

async function getArtFair(key: string) {
  const { data: bySlug } = await supabase.from("art_fairs").select("*").eq("slug", key).maybeSingle();
  const { data } = bySlug
    ? { data: bySlug }
    : await supabase.from("art_fairs").select("*").eq("id", key).maybeSingle();
  const fair = data
    ? mapDbArtFairToArtFair(data)
    : mockArtFairs.find((f) => f.slug === key || f.id === key);
  if (!fair) return undefined;
  return { ...fair, status: resolveArtFairStatus(fair) };
}

async function getAllArtFairs() {
  const { data } = await supabase.from("art_fairs").select("*");
  const mapped = data ? data.map(mapDbArtFairToArtFair) : [];
  return withResolvedStatus(mapped.length > 0 ? mapped : mockArtFairs);
}

// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

// 상세 페이지는 빌드 시 미리 만들지 않고 첫 방문 때 생성해 캐시
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const fair = await getArtFair(id);
  if (!fair) return {};
  const profile = fair.slug ? ART_FAIR_PROFILE[fair.slug] : undefined;
  return buildSeoMetadata({
    title: profile?.title ?? `${fair.name} — 아트페어 참가 | FOEM 포엠`,
    description: profile?.description ?? [artFairSummaryKo(fair), fair.description].filter(Boolean).join(" ").slice(0, 300),
    path: artFairPath(fair),
    images: fair.coverImage ? [{ url: fair.coverImage, alt: fair.name }] : undefined,
  });
}

function formatDateRange(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const monthFmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric" });
  const yearFmt = new Intl.DateTimeFormat("en-US", { year: "numeric" });
  return `${monthFmt.format(s)} – ${monthFmt.format(e)}, ${yearFmt.format(e)}`;
}

function formatDate(date: string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(d);
}

const STATUS_LABEL: Record<string, string> = {
  upcoming: "Upcoming",
  current: "On Now",
  past: "Past",
};

const STATUS_COLOR: Record<string, string> = {
  upcoming: "text-[#268042] border-[#268042]",
  current: "text-[#1A5C30] border-[#1A5C30] bg-[#e8f5ee]",
  past: "text-[#9A9A9A] border-[#9A9A9A]",
};

export default async function ArtFairDetailPage({ params }: Props) {
  const { id } = await params;
  const fair = await getArtFair(id);
  if (!fair) notFound();
  if (fair.slug && id !== fair.slug) permanentRedirect(artFairPath(fair));

  const profile = fair.slug ? ART_FAIR_PROFILE[fair.slug] : undefined;

  const artworkIds = fair.artworkIds ?? [];
  let featuredWorks: NonNullable<ReturnType<typeof getArtworkById>>[] = [];
  if (artworkIds.length > 0) {
    const { data: dbWorks } = await supabase.from("artworks").select(ARTWORK_PUBLIC_COLUMNS).in("id", artworkIds);
    const mappedDbWorks = dbWorks ? dbWorks.map(mapDbArtworkToArtwork) : [];
    const worksById = new Map(
      (mappedDbWorks.length > 0 ? mappedDbWorks : artworkIds.map((wid) => getArtworkById(wid)).filter(Boolean))
        .map((w) => [w!.id, w!])
    );
    featuredWorks = artworkIds
      .map((wid) => worksById.get(wid))
      .filter(Boolean)
      .filter((w) => w!.images[0]?.startsWith("/artworks/") || w!.images[0]?.includes("supabase.co")) as NonNullable<ReturnType<typeof getArtworkById>>[];
  }

  const otherFairs = await getAllArtFairs();

  const coverUrl = fair.coverImage?.startsWith("http")
    ? fair.coverImage
    : `https://www.foem.co.kr${fair.coverImage?.startsWith("/") ? "" : "/"}${fair.coverImage}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExhibitionEvent",
    name: fair.name,
    url: `${SITE}${artFairPath(fair)}`,
    description: [artFairSummaryKo(fair), fair.description, ...(profile?.about.map((p) => p.en) ?? [])].filter(Boolean).join(" "),
    ...(profile?.officialUrl ? { sameAs: profile.officialUrl } : {}),
    startDate: fair.startDate,
    endDate: fair.endDate,
    image: [coverUrl, ...(profile?.photos?.map((p) => `${SITE}${p.src}`) ?? [])],
    location: {
      "@type": "Place",
      name: fair.venue,
      address: fair.location,
    },
    // FOEM은 주최자가 아니라 참가 갤러리
    contributor: ORG_REF,
  };

  return (
    <div className="bg-[#F6F4EB] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative w-full h-screen bg-[#1A1A1A] overflow-hidden">
        <Image
          src={fair.coverImage}
          alt={fair.name}
          fill
          className="object-contain object-center"
          priority
          placeholder="blur"
          blurDataURL={getBlurDataUrl(fair.coverImage)}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute top-6 left-6 z-10">
          <Link
            href="/art-fair"
            className="text-[11px] tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors"
          >
            ← Art Fair
          </Link>
        </div>
        <div className="absolute bottom-10 left-0 right-0 px-8 z-10">
          <span className={`inline-block text-[10px] tracking-[0.2em] uppercase border px-3 py-1 mb-4 ${STATUS_COLOR[fair.status]}`}>
            {STATUS_LABEL[fair.status]}
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold uppercase text-white leading-[0.95] max-w-3xl"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            {fair.name}
          </h1>
          {profile && <p className="mt-4 text-sm tracking-wide text-white/80">FOEM 포엠 · Contemporary Art Gallery, Seoul</p>}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 lg:gap-20">

          {/* Left: Details */}
          <div className="lg:col-span-1">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-5">Fair Details</p>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-1">Venue</p>
                <p className="text-[#1A1A1A]">{fair.venue}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-1">Location</p>
                <p className="text-[#1A1A1A]">{fair.location}</p>
              </div>
              {fair.boothNumber && (
                <div>
                  <p className="text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-1">Booth</p>
                  <p className="text-[#1A1A1A]">{fair.boothNumber}</p>
                </div>
              )}
              <div>
                <p className="text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-1">Dates</p>
                <p className="text-[#1A1A1A]">{formatDateRange(fair.startDate, fair.endDate)}</p>
              </div>
              {fair.previewDate && (
                <div>
                  <p className="text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-1">VIP Preview</p>
                  <p className="text-[#1A1A1A]">{formatDate(fair.previewDate)}</p>
                </div>
              )}
              <div>
                <p className="text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-1">Artists</p>
                <p className="text-[#1A1A1A]">{fair.artists.length > 0 ? fair.artists.map((name, i) => {
                  const entry = Object.entries(ARTIST_SEO).find(([, a]) => a.nameEn === name);
                  return (
                    <span key={name}>
                      {i > 0 && ", "}
                      {entry ? <Link href={`/artists/${entry[0]}`} className="text-[#268042] underline underline-offset-4">{name} {entry[1].nameKo}</Link> : name}
                    </span>
                  );
                }) : <Bi ko="추후 공개" en="To be announced" />}</p>
              </div>
            </div>
          </div>

          {/* Right: Description */}
          <div className="lg:col-span-2">
            {fair.description && !profile && (
              <>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-5">About</p>
                <p className="text-[1.05rem] text-[#3A3A3A] leading-[1.85]">
                  <Bi {...bilingual(fair.description)} />
                </p>
              </>
            )}

            {profile && (
              <div className="space-y-5 text-[1.05rem] text-[#3A3A3A] leading-[1.85] break-keep">
                {profile.about.map((p) => <Bi key={p.en} as="p" {...p} />)}
                {profile.local && <p lang={profile.local.lang} className="text-base text-[#4A4A4A]">{profile.local.text}</p>}
                <p className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#268042]">
                  <Link href="/artists" className="underline underline-offset-4"><Bi ko="포엠 작가 보기" en="Artists of FOEM" /></Link>
                  {profile.listingUrl && (
                    <a href={profile.listingUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      <Bi ko="공식 갤러리 목록의 FOEM" en="FOEM in the official gallery list" />
                    </a>
                  )}
                  {profile.instagramUrl && (
                    <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      <Bi ko="인스타그램 소식" en="Instagram announcement" />
                    </a>
                  )}
                  {profile.more?.map((m) => (
                    <a key={m.url} href={m.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4"><Bi {...m.label} /></a>
                  ))}
                  {profile.officialUrl && (
                    <a href={profile.officialUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      <Bi ko={`${fair.name} 공식 사이트`} en={`${fair.name} official site`} />
                    </a>
                  )}
                </p>
              </div>
            )}

            {!fair.description && !profile && (
              <p className="text-[1.05rem] text-[#3A3A3A] leading-[1.85]">
                <Bi
                  ko={`포엠은 ${fair.name}에서 엄선한 작품을 ${fair.status === "past" ? "선보였습니다" : "선보입니다"}.`}
                  en={`FOEM participates in ${fair.name}, presenting carefully selected works${fair.artists.length > 0 ? ` by ${fair.artists.join(", ")}` : ""}.`}
                />
              </p>
            )}
            <p className="mt-5 text-sm text-[#9A9A9A] leading-[1.85] break-keep">{artFairSummaryKo(fair)}</p>
          </div>
        </div>

        {/* 현장 사진 — lib/artFairProfile.ts. 이미 웹용으로 줄인 파일이라 Vercel 이미지 변환을 거치지 않는다 (무료 한도 초과 문제) */}
        {profile?.photos && (
          <section className="mt-20 pt-16 border-t border-[#d4e8da]">
            <h2 className="text-2xl font-normal text-[#268042] mb-8" style={{ fontFamily: "var(--font-playfair)" }}>
              <Bi ko="현장 사진" en="At the Fair" />
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-4 gap-y-8">
              {profile.photos.map((p, i) => (
                <figure key={p.src} className={i === 0 ? "col-span-2 lg:col-span-12" : p.width > p.height ? "col-span-2 sm:col-span-1 lg:col-span-6" : "lg:col-span-3"}>
                  <Image
                    src={p.src}
                    alt={`${p.caption.ko} — ${p.caption.en}`}
                    width={p.width}
                    height={p.height}
                    unoptimized
                    className="w-full h-auto"
                  />
                  <figcaption className="mt-3 text-xs text-[#5a9e72] leading-relaxed break-keep"><Bi {...p.caption} /></figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Featured works */}
        {featuredWorks.length > 0 && (
          <div className="mt-20 pt-16 border-t border-[#d4e8da]">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-8">
              Works Presented
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-[#d4e8da]">
              {featuredWorks.map((work) => {
                if (!work) return null;
                const isWide = work.orientation === "landscape";
                return (
                  <Link
                    key={work.id}
                    href={artworkPath(work)}
                    className="group bg-[#F6F4EB] overflow-hidden block"
                  >
                    <div
                      className="relative overflow-hidden bg-[#e8f0eb]"
                      style={{ aspectRatio: isWide ? "3/2" : work.orientation === "square" ? "1/1" : "4/5" }}
                    >
                      <Image
                        src={work.images[0]}
                        alt={work.title}
                        fill
                        className={`${isWide || work.orientation === "square" ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.03]`}
                        sizes="(max-width: 640px) 50vw, 25vw"
                        placeholder="blur"
                        blurDataURL={getBlurDataUrl(work.images[0])}
                      />
                      {work.isSold && (
                        <div className="absolute top-2 left-2 bg-[#1A1A1A] text-[#F6F4EB] text-[10px] tracking-[0.1em] uppercase px-2 py-0.5">
                          Sold
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-0.5">
                        {work.artistName}
                      </p>
                      <h3
                        className="text-sm font-normal text-[#1A1A1A] mb-1 group-hover:text-[#268042] transition-colors"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {work.title}
                      </h3>
                      <p className="text-xs text-[#9A9A9A]">
                        {work.isSold ? "Sold Out" : <MemberPrice workId={work.id} asLink={false} guest="hide" />}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Other fairs */}
        <div className="mt-20 pt-16 border-t border-[#d4e8da]">
          <div className="flex items-center justify-between mb-8">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A]">Other Art Fairs</p>
            <Link
              href="/art-fair"
              className="text-[11px] tracking-[0.15em] uppercase text-[#268042] hover:text-[#1a5c30] transition-colors"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {otherFairs
              .filter((f) => f.id !== fair.id)
              .slice(0, 3)
              .map((f) => (
                <Link
                  key={f.id}
                  href={artFairPath(f)}
                  className="group flex gap-4 items-start"
                >
                  <div className="relative w-20 h-14 flex-shrink-0 overflow-hidden bg-[#e8f0eb]">
                    <Image
                      src={f.coverImage}
                      alt={f.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      sizes="80px"
                      placeholder="blur"
                      blurDataURL={getBlurDataUrl(f.coverImage)}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#1A1A1A] group-hover:text-[#268042] transition-colors leading-tight">
                      {f.name}
                    </p>
                    <p className="text-[11px] text-[#9A9A9A] mt-0.5">{f.location}</p>
                    <span className={`text-[10px] tracking-[0.1em] uppercase mt-1 inline-block ${
                      f.status === "current" ? "text-[#268042]" :
                      f.status === "upcoming" ? "text-[#268042]" : "text-[#9A9A9A]"
                    }`}>
                      {STATUS_LABEL[f.status]}
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
