import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Artwork, getArtistBySlug, getArtworksByArtist, getVideosByArtist } from "@/lib/mockData";
import VideoPlayer from "@/components/VideoPlayer";
import { supabase, mapDbArtworkToArtwork, mapDbArtistToArtist } from "@/lib/supabase";
import { getBlurDataUrl } from "@/lib/blurUrl";
import NaturalImage from "@/components/NaturalImage";
import { artistLabelKo, buildSeoMetadata, ARTIST_SEO } from "@/lib/seo";
import { ARTIST_PROFILE } from "@/lib/artistProfile";
import { formatWorkCount } from "@/lib/workCounts";
import { artworkPath } from "@/lib/artworkPath";
import { insightPath, insightsByArtist } from "@/lib/insights";
import Bi from "@/components/Bi";
import { SITE, ORG_REF, absoluteUrl, artistId, breadcrumb, jsonLdString, videoObject } from "@/lib/structuredData";

// 인스타그램 외 작가 공식 프로필 (구조화 데이터 sameAs용 — Google이 작가 이름과 이 페이지를 연결하는 데 사용)
const ARTIST_EXTRA_PROFILES: Record<string, string[]> = {
  "betty-moon": ["https://www.youtube.com/@bettymoonstudio", "https://www.bettymoonstudio.com"],
};

// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

// 상세 페이지는 빌드 시 미리 만들지 않고 첫 방문 때 생성해 캐시
export async function generateStaticParams() {
  return [];
}

/**
 * 전시회 스타일 작품 타일 — 행 높이를 고정하고 폭은 NaturalImage가 실측한 원본
 * 비율만큼만 늘어난다. 크롭 없이 작품마다 실제 비율 차이가 폭 차이로만 드러난다.
 */
function WorkTile({ work, heightClassName, artistLabel }: { work: Artwork; heightClassName?: string; artistLabel: string }) {
  return (
    <Link href={artworkPath(work)} className="group flex flex-col items-start">
      <div className="relative bg-[#e8f0eb]">
        <NaturalImage
          src={work.images[0]}
          alt={`${work.title} — ${artistLabel}`}
          orientation={work.orientation}
          heightClassName={heightClassName}
          sizes="300px"
        />
        {work.isSold && (
          <div className="absolute top-3 left-3 bg-[#1A1A1A] text-[#F5F3EF] text-[11px] tracking-[0.15em] uppercase px-3 py-1 z-10">
            Sold
          </div>
        )}
      </div>
      <div className="pt-5 w-full">
        <h3 className="text-base font-normal text-[#268042] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
          {work.title}
        </h3>
        {work.title_ko && work.title_ko !== work.title && (
          <p lang="ko" className="lang-ko text-xs text-[#9A9A9A] mb-1">{work.title_ko}</p>
        )}
        {work.dimensions && <p className="text-xs text-[#9A9A9A] mb-2">{work.dimensions}</p>}
        {/* 작가 페이지는 가격 없이 (2026-12-23), 판매 완료만 표시 */}
        {work.isSold && <p className="text-sm text-[#4A4A4A]">Sold Out</p>}
      </div>
    </Link>
  );
}

/**
 * 작가노트. 긴 노트는 첫 1~2단락(제목 + 첫 문단)만 먼저 보여주고 나머지는 접어둔다.
 * 접힌 글과 다른 언어 글도 HTML에는 그대로 있어 검색엔진은 전체를 읽는다.
 */
function StatementText({
  lang,
  text,
  collapsible,
  hideByLang,
}: {
  lang: "ko" | "en";
  text?: string;
  collapsible: boolean;
  hideByLang: boolean;
}) {
  if (!text) return null;
  const paragraphs = text.split(/\n\s*\n/);
  const previewCount = !collapsible
    ? paragraphs.length
    : paragraphs.length > 2 && paragraphs[0].length < 80 ? 2 : 1;
  const preview = paragraphs.slice(0, previewCount).join("\n\n");
  const rest = paragraphs.slice(previewCount).join("\n\n");
  return (
    <div lang={lang} className={hideByLang ? `lang-${lang}` : undefined}>
      <p className="text-sm text-[#4A4A4A] leading-relaxed whitespace-pre-line">{preview}</p>
      {rest && (
        <details className="group mt-4">
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer inline-block text-[11px] tracking-[0.15em] uppercase text-[#268042] border-b border-[#268042]/40 pb-0.5 hover:text-[#1a5c30] hover:border-[#1a5c30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#268042]/40 transition-colors">
            <span className="group-open:hidden">{lang === "ko" ? "작가노트 전체 보기" : "Read more"}</span>
            <span className="hidden group-open:inline">{lang === "ko" ? "접기" : "Close"}</span>
          </summary>
          <p className="mt-4 text-sm text-[#4A4A4A] leading-relaxed whitespace-pre-line">{rest}</p>
        </details>
      )}
    </div>
  );
}

async function getArtist(slug: string) {
  const { data } = await supabase.from("artists").select("*").eq("slug", slug).maybeSingle();
  if (data) return mapDbArtistToArtist(data);
  return getArtistBySlug(slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = await getArtist(slug);
  if (!artist) return {};

  const koKeywords = artist.name_ko ? artist.name_ko.split(" ") : [];
  const titleKo = artist.name_ko ? ` (${artist.name_ko})` : "";
  // 한국어 문구가 준비된 작가는 그걸 쓰고, 새로 추가된 작가는 영문 bio로 폴백
  const seo = ARTIST_SEO[slug] ?? {
    title: `${artist.name}${titleKo} | FOEM 포엠`,
    description: artist.bio.slice(0, 155) + "…",
  };

  return {
    ...buildSeoMetadata({
      title: seo.title,
      description: seo.description,
      path: `/artists/${slug}`,
      images: artist.photo
        ? [{ url: ARTIST_SEO[slug]?.ogImage ?? artist.photo, alt: artistLabelKo(slug) ? `${artistLabelKo(slug)} ${artist.name}` : artist.name }]
        : undefined,
    }),
    keywords: [artist.name, ...koKeywords, ...(ARTIST_SEO[slug]?.keywords ?? []), "FOEM", "포엠", "아트갤러리", "현대미술", "원화"],
  };
}

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artist = await getArtist(slug);

  if (!artist) notFound();

  // Supabase DB에서 해당 작가의 작품 조회
  const { data: dbArtworks } = await supabase
    .from("artworks")
    .select("*")
    .eq("artist_id", artist.id)
    .order("created_at", { ascending: true });

  const mappedDbArtworks = dbArtworks ? dbArtworks.map(mapDbArtworkToArtwork) : [];
  const allWorks = mappedDbArtworks.length > 0 ? (mappedDbArtworks as Artwork[]) : [...getArtworksByArtist(artist.id)];

  // 홈·작가 목록의 작품 수와 맞도록 전체 작품을 보여준다 (시리즈 없는 작가는 최신 추가순).
  const hasSeries = allWorks.some(w => w.series);
  const works = hasSeries ? allWorks : allWorks.reverse();
  const availableCount = works.filter(w => !w.isSold && !w.notForSale).length;
  const videos = getVideosByArtist(artist.id);
  const featuredVideo = videos[0] ?? null;
  // 이미지 검색·접근성용: "작품명 — 서병관 Byeong Gwan Seo"
  const artistLabel = artist.name_ko ? `${artist.name_ko.split(" ")[0]} ${artist.name}` : artist.name;
  const artistSeo = ARTIST_SEO[slug];
  const profile = ARTIST_PROFILE[slug];
  const labelKo = artistLabelKo(slug);
  const [mainRoleKo, ...otherRolesKo] = artistSeo?.roleKo?.split(" · ") ?? [];
  // 큰 제목에 한글 이름을 함께 쓰므로, 그 아래 줄에는 다른 이름(예: 문유경)이 있을 때만 표시
  const otherNames = artistSeo ? artist.name_ko?.split(" ").filter((n) => n !== artistSeo.nameKo).join(" ") : artist.name_ko;
  const jobTitles = [artistSeo?.roleEn, ...(artistSeo?.roleKo?.split(" · ") ?? [])].filter(Boolean) as string[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE}/artists/${artist.slug}`,
        url: `${SITE}/artists/${artist.slug}`,
        name: artistSeo?.title ?? artist.name,
        inLanguage: ["ko", "en"],
        mainEntity: { "@id": artistId(artist.slug) },
      },
      {
        "@type": "Person",
        "@id": artistId(artist.slug),
        name: artist.name,
        alternateName: artist.name_ko ? artist.name_ko.split(" ") : undefined,
        description: profile ? `${profile.introKo} ${profile.introEn}` : artistSeo?.description ?? artist.bio,
        award: profile?.awards.map((a) => a.ko ?? a.en),
        jobTitle: jobTitles.length ? jobTitles : undefined,
        url: `${SITE}/artists/${artist.slug}`,
        image: absoluteUrl(artist.photo),
        sameAs: [
          ...(artist.instagram ? [`https://www.instagram.com/${artist.instagram.replace("@", "")}`] : []),
          ...(ARTIST_EXTRA_PROFILES[artist.slug] ?? []),
        ],
        affiliation: ORG_REF,
        performerIn: profile?.exhibitions.some((e) => e.fair) ? profile.exhibitions
          .filter((e) => e.fair)
          .map((e) => ({
            "@type": "ExhibitionEvent",
            name: e.fair!.name,
            startDate: e.fair!.startDate,
            endDate: e.fair!.endDate,
            url: e.href ? `${SITE}${e.href}` : undefined,
            location: {
              "@type": "Place",
              name: e.fair!.place,
              address: { "@type": "PostalAddress", addressLocality: e.fair!.city, addressCountry: e.fair!.country },
            },
          })) : undefined,
      },
      breadcrumb([
        { name: "Artists", path: "/artists" },
        { name: artist.name, path: `/artists/${artist.slug}` },
      ]),
      ...(featuredVideo
        ? [videoObject(featuredVideo, `${artistLabel} — ${artistSeo?.description ?? artist.bio}`)].filter(Boolean)
        : []),
    ],
  };

  return (
    <div className="bg-[#F6F4EB]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-[#5a9e72] mb-12">
          <Link href="/artists" className="hover:text-[#268042] transition-colors">
            Artists
          </Link>
          <span>/</span>
          <span className="text-[#268042]">{artist.name}</span>
        </div>

        {/* 1. 대형 영상 플레이어 */}
        {featuredVideo ? (
          <div className="mb-20">
            <VideoPlayer video={featuredVideo} />
          </div>
        ) : (
          <div className="mb-20 aspect-video bg-[#e8f0eb] flex flex-col items-center justify-center gap-3">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5a9e72]">Video</p>
            <p className="text-sm text-[#9A9A9A]"><Bi ko="준비중입니다" en="Coming soon" /></p>
          </div>
        )}

        {/* 2. 아티스트 프로필 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          <div className="relative aspect-[4/5] bg-[#e8f0eb] overflow-hidden">
            <Image
              src={artist.photo}
              alt={labelKo ? `${labelKo} ${artist.name}` : artist.name}
              fill
              className="object-cover"
              style={artist.photoFilter ? { filter: artist.photoFilter } : undefined}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL={getBlurDataUrl(artist.photo)}
            />
          </div>

          <div className="lg:sticky lg:top-24 flex flex-col justify-center">
            {/* 이름 영역 (2027-01-02 정리): 직함 한 줄 → 한글 이름(크게) → 영문 이름 → 나머지 정보 한 줄.
                이름 두 줄은 G마켓 산스 Bold(--font-name), 나머지는 Pretendard. 직함·이름은 검색용으로 h1 안에 둔다 */}
            <h1 className="mb-6 text-[#268042]" style={{ fontFamily: "var(--font-body)" }}>
              <span className="block mb-4 text-[14px] font-bold tracking-[0.2em] uppercase text-[#5a9e72]">
                {artistSeo?.roleEn ?? "Artist"}
              </span>
              {/* "사진작가 베티문 | BETTY MOON" 한 줄. 폭이 모자라 영문이 다음 줄로 내려가면
                  세로선이 줄 맨 앞의 잘리는 영역에 들어가 자동으로 숨겨진다 (overflow-hidden + 음수 margin) */}
              {artistSeo ? (
                <span className="block overflow-hidden py-1" style={{ fontFamily: "var(--font-name)" }}>
                  <span className="flex flex-wrap items-baseline gap-y-1 -ml-10">
                    <span lang="ko" className="flex items-baseline gap-x-3 pl-10">
                      {mainRoleKo && (
                        <span className="text-2xl md:text-[28px] font-bold tracking-[-0.04em]">{mainRoleKo}</span>
                      )}
                      <span className="text-[34px] md:text-[40px] font-bold tracking-[-0.05em] leading-[1.1]">
                        {artistSeo.nameKo}
                      </span>{" "}
                    </span>
                    <span className="relative pl-10 text-[34px] md:text-[40px] font-bold uppercase tracking-[-0.03em] leading-[1.1]">
                      <span
                        aria-hidden="true"
                        className="absolute left-[18px] top-1/2 -translate-y-1/2 h-[0.7em] w-[3px] bg-[#5a9e72]"
                      />
                      {artist.name}
                    </span>
                  </span>
                </span>
              ) : (
                <span
                  style={{ fontFamily: "var(--font-name)" }}
                  className="block text-5xl md:text-[58px] font-bold tracking-[-0.02em] leading-[1.1]"
                >
                  {artist.name}
                </span>
              )}
            </h1>
            {/* 별칭·다른 직함은 작은 회색 한 줄로 */}
            {(otherNames || otherRolesKo.length > 0) && (
              <p className="mb-8 text-sm text-[#9A9A9A]">
                {[otherNames, ...otherRolesKo].filter(Boolean).join(" · ")}
              </p>
            )}

            {profile && (
              <Bi
                as="p"
                className="mb-8 text-base text-[#1A1A1A] leading-relaxed break-keep"
                ko={profile.introKo}
                en={profile.introEn}
              />
            )}

            {!artist.statement && (
              <Bi as="p" className="mb-4 text-sm text-[#4A4A4A] leading-relaxed" ko={artist.bio_ko} en={artist.bio} />
            )}
            {artist.statement && (
              <div className="mb-8 pt-6 border-t border-[#d4e8da]">
                {/* 짧은 노트(서병관 등)는 전부 펼치고, 영문 1,500자 넘는 긴 노트만 접음 */}
                <StatementText
                  lang="ko"
                  text={artist.statement_ko}
                  collapsible={artist.statement.length > 1500}
                  hideByLang
                />
                <StatementText
                  lang="en"
                  text={artist.statement}
                  collapsible={artist.statement.length > 1500}
                  hideByLang={Boolean(artist.statement_ko)}
                />
              </div>
            )}

            {artist.instagram && (
              <p className="text-xs text-[#9A9A9A] tracking-wide mb-2">
                Instagram:{" "}
                <a
                  href={`https://instagram.com/${artist.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#268042] hover:text-[#1a5c30] transition-colors"
                >
                  {artist.instagram}
                </a>
              </p>
            )}

            <div className="mt-8 pt-8 border-t border-[#d4e8da]">
              <p className="text-[11px] tracking-[0.15em] uppercase text-[#5a9e72]">
                {formatWorkCount(works.length, availableCount)}
              </p>
            </div>
          </div>
        </div>

        {/* 이력 — 내용은 lib/artistProfile.ts */}
        {profile && (profile.exhibitions.length > 0 || profile.awards.length > 0) && (
          <section className="border-t border-[#d4e8da] pt-12 mb-20 grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
            <div>
              <h2 className="text-2xl font-normal text-[#268042] mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                <Bi ko="주요 전시" en="Selected Exhibitions" />
              </h2>
              {profile.counts && <p className="text-sm text-[#5a9e72] mb-6"><Bi {...profile.counts} /></p>}
              <ul className="space-y-3">
                {profile.exhibitions.map((e) => (
                  <li key={e.en} className="flex gap-5 text-sm text-[#4A4A4A] leading-relaxed">
                    <span className="shrink-0 tabular-nums text-[#268042]">{e.year}</span>
                    {e.href ? (
                      <Link
                        href={e.href}
                        className="break-keep text-[#268042] underline decoration-[#d4e8da] underline-offset-4 hover:decoration-[#268042] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#268042]"
                      >
                        <Bi ko={e.ko} en={e.en} /> →
                      </Link>
                    ) : (
                      <Bi className="break-keep" ko={e.ko} en={e.en} />
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-normal text-[#268042] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
                <Bi ko="수상과 선정" en="Awards" />
              </h2>
              <ul className="space-y-3">
                {profile.awards.map((a) => (
                  <li key={a.en} className="text-sm text-[#4A4A4A] leading-relaxed">
                    <Bi className="break-keep" ko={a.ko} en={a.en} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {profile?.method && (
          <section className="border-t border-[#d4e8da] pt-12 mb-20 max-w-3xl">
            <h2 className="text-2xl font-normal text-[#268042] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
              <Bi ko={profile.method.titleKo} en={profile.method.titleEn} />
            </h2>
            <Bi as="p" className="text-base text-[#4A4A4A] leading-relaxed break-keep" ko={profile.method.ko} en={profile.method.en} />
          </section>
        )}

        {/* 이 작가가 나오는 Insights 글 */}
        {insightsByArtist(slug).length > 0 && (
          <section className="border-t border-[#d4e8da] pt-12 mb-20 max-w-3xl">
            <h2 className="text-2xl font-normal text-[#268042] mb-6" style={{ fontFamily: "var(--font-playfair)" }}>Insights</h2>
            <ul className="space-y-3">
              {insightsByArtist(slug).map((x) => (
                <li key={x.slug}>
                  <Link href={insightPath(x)} className="text-base text-[#268042] underline underline-offset-4 break-keep hover:opacity-70 transition-opacity">
                    <Bi {...x.title} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 3. 작품 그리드 */}
        {works.length === 0 && (
          <div className="mb-20">
            <h2
              className="text-2xl font-normal text-[#268042] mb-10"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Works
            </h2>
            <div className="aspect-[3/1] bg-[#e8f0eb] flex flex-col items-center justify-center gap-3">
              <p className="text-xs tracking-[0.2em] uppercase text-[#5a9e72]">Works</p>
              <p className="text-sm text-[#9A9A9A]"><Bi ko="준비중입니다" en="Coming soon" /></p>
            </div>
          </div>
        )}
        {works.length > 0 && (
          <div>
            <h2
              className="text-2xl font-normal text-[#268042] mb-10"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              <Bi ko={labelKo ? `${labelKo}의 작품` : "작품"} en={`Works by ${artist.name}`} />
            </h2>

            {/* 시리즈 그룹 렌더링 */}
            {hasSeries && (() => {
              const groupMap = new Map<string, Artwork[]>();
              for (const w of works) {
                const key = w.series ?? '';
                if (!groupMap.has(key)) groupMap.set(key, []);
                groupMap.get(key)!.push(w);
              }
              return (
                <div className="space-y-16">
                  {[...groupMap.entries()].map(([seriesName, seriesWorks]) => (
                    <div key={seriesName}>
                      {seriesName && (
                        <div className="inline-block bg-[#268042] text-[#F6F4EB] text-[11px] tracking-[0.2em] uppercase px-4 py-2 mb-6">
                          {seriesName}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-x-6 gap-y-12">
                        {seriesWorks.map(w => <WorkTile key={w.id} work={w} artistLabel={artistLabel} />)}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* 베티문: 이전 고정 비율 그리드로 복구 (worksGrid:2라 항상 object-cover라 크롭 문제 없음) */}
            {!hasSeries && artist.id === 'a1' && (() => {
              const twoCol = artist.worksGrid === 2;
              return (
                <div className={`grid gap-px bg-[#d4e8da] ${twoCol ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-3'}`}>
                  {works.map((work, index) => {
                    const isFeatured = !twoCol && index === 0 && work.orientation === 'landscape';
                    return (
                      <Link
                        key={work.id}
                        href={artworkPath(work)}
                        className={`group bg-[#F6F4EB] overflow-hidden block${isFeatured ? ' col-span-2 lg:col-span-3' : ''}`}
                      >
                        <div className={`relative overflow-hidden bg-[#e8f0eb]${twoCol ? ' aspect-[3/2]' : isFeatured ? ' aspect-[3/2]' : ' aspect-[4/5]'}`}>
                          <Image
                            src={work.images[0]}
                            alt={`${work.title} — ${artistLabel}`}
                            fill
                            className={`${twoCol ? 'object-cover' : isFeatured ? 'object-cover' : (work.orientation === 'landscape' || work.orientation === 'square') && !work.fillFrame ? 'object-contain' : 'object-cover'} transition-transform duration-700 group-hover:scale-[1.03]`}
                            sizes={twoCol ? '50vw' : isFeatured ? '100vw' : '(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw'}
                            placeholder="blur"
                            blurDataURL={getBlurDataUrl(work.images[0])}
                          />
                          {work.isSold && (
                            <div className="absolute top-3 left-3 bg-[#1A1A1A] text-[#F5F3EF] text-[11px] tracking-[0.15em] uppercase px-3 py-1">Sold</div>
                          )}
                        </div>
                        <div className="p-5">
                          <h3 className="text-base font-normal text-[#268042] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>{work.title}</h3>
                          {work.dimensions && <p className="text-xs text-[#9A9A9A] mb-2">{work.dimensions}</p>}
                          {/* 작가 페이지는 가격 없이 (2026-12-23), 판매 완료만 표시 */}
                          {work.isSold && <p className="text-sm text-[#4A4A4A]">Sold Out</p>}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              );
            })()}

            {/* 나머지 작가(박성은 포함): 전시회 스타일 통일 그리드, 크롭 없음 */}
            {!hasSeries && artist.id !== 'a1' && (() => {
              const twoCol = artist.worksGrid === 2;
              const heightClassName = twoCol
                ? "h-[280px] sm:h-[360px] lg:h-[440px]"
                : "h-[220px] sm:h-[260px] lg:h-[320px]";

              let orderedWorks = works;
              if (artist.worksLayout === 'portrait3-mixed') {
                const rawPortraits = works.filter(w => !w.orientation || w.orientation === 'portrait');
                const rest = works.filter(w => w.orientation && w.orientation !== 'portrait');
                const portraits = rawPortraits.length === 3
                  ? [rawPortraits[1], rawPortraits[0], rawPortraits[2]]
                  : rawPortraits;
                orderedWorks = [...portraits, ...rest];
              }

              return (
                <div className="flex flex-wrap gap-x-6 gap-y-12">
                  {orderedWorks.map(work => (
                    <WorkTile key={work.id} work={work} heightClassName={heightClassName} artistLabel={artistLabel} />
                  ))}
                </div>
              );
            })()}
          </div>
        )}

      </div>
    </div>
  );
}
