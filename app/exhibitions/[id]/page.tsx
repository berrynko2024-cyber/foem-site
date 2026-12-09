import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { exhibitions as mockExhibitions } from "@/lib/mockData";
import { supabase, mapDbExhibitionToExhibition } from "@/lib/supabase";
import { getBlurDataUrl } from "@/lib/blurUrl";
import { ExhibitionGallery } from "./ExhibitionGallery";
import { ExhibitionWorks } from "./ExhibitionWorks";
import { exhibitionPath } from "@/lib/exhibitionPath";
import { FONT_BODY, FONT_HEADLINE } from "./fonts";
// 한글 = Pretendard (이 페이지에서만 로드)
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";

type Props = { params: Promise<{ id: string }> };

// URL 세그먼트는 slug(until-now-from-here-2026) 또는 예전 id(e12) 둘 다 받는다 — slug가 아닌 주소로 오면 slug 주소로 308 이동
async function getExhibition(raw: string) {
  const key = decodeURIComponent(raw).toLowerCase();
  const { data: bySlug } = await supabase.from("exhibitions").select("*").eq("slug", key).maybeSingle();
  const { data } = bySlug
    ? { data: bySlug }
    : await supabase.from("exhibitions").select("*").eq("id", key).maybeSingle();
  if (data) return mapDbExhibitionToExhibition(data);
  return mockExhibitions.find((e) => e.slug === key || e.id === key);
}

// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

// 상세 페이지는 빌드 시 미리 만들지 않고 첫 방문 때 생성해 캐시
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const ex = await getExhibition(id);
  if (!ex) return {};
  // 검색 결과용 요약: 제목·부제·한글 부제·기간·참여 작가(한글 이름 포함) → 서문 앞부분
  const summary = [
    [ex.title, ex.titleEn].filter(Boolean).join(" — "),
    ex.subtitleKo,
    formatDateRange(ex.startDate, ex.endDate),
    ex.artists.length ? `참여 작가: ${ex.artists.join(", ")}` : undefined,
  ].filter(Boolean).join(" · ");
  const body = (ex.description || ex.descriptionKo || "").replace(/^# /gm, "").replace(/\s+/g, " ").trim();
  const full = body ? `${summary}. ${body}` : summary;
  const description = full.length > 300 ? `${full.slice(0, 299)}…` : full;
  const pageTitle = ex.subtitleKo ? `${ex.title} — ${ex.subtitleKo}` : ex.title;
  return {
    title: pageTitle,
    description,
    openGraph: {
      title: `${pageTitle} — FOEM`,
      description,
      images: [{ url: ex.coverImage }],
    },
    alternates: {
      canonical: `https://www.foem.co.kr${exhibitionPath(ex)}`,
    },
  };
}

function formatDateRange(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const fmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric" });
  const year = new Intl.DateTimeFormat("en-US", { year: "numeric" }).format(e);
  return `${fmt.format(s)} – ${fmt.format(e)}, ${year}`;
}

const statusLabel: Record<string, string> = {
  current: "Current Exhibition",
  upcoming: "Upcoming Exhibition",
  past: "Past Exhibition",
};

export default async function ExhibitionDetailPage({ params }: Props) {
  const { id } = await params;
  const ex = await getExhibition(id);
  if (!ex) notFound();
  if (ex.slug && id !== ex.slug) permanentRedirect(exhibitionPath(ex));
  const hasDescription = ex.description || ex.descriptionKo || ex.videoUrl;

  const coverUrl = ex.coverImage?.startsWith("http")
    ? ex.coverImage
    : `https://www.foem.co.kr${ex.coverImage?.startsWith("/") ? "" : "/"}${ex.coverImage}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExhibitionEvent",
    name: ex.title,
    url: `https://www.foem.co.kr${exhibitionPath(ex)}`,
    alternateName: [ex.titleEn, ex.subtitleKo].filter(Boolean),
    description: (ex.description || ex.descriptionKo)?.replace(/^# /gm, "") || undefined,
    performer: ex.artists.map((name) => ({ "@type": "Person", name })),
    workFeatured: ex.works?.flatMap((g) =>
      g.items.map((w) => ({
        "@type": "VisualArtwork",
        name: w.title,
        creator: { "@type": "Person", name: g.artistKo ? `${g.artist} (${g.artistKo})` : g.artist },
        artMedium: w.medium,
        dateCreated: w.year,
        image: w.image ? `https://www.foem.co.kr${w.image}` : undefined,
      }))
    ),
    startDate: ex.startDate,
    endDate: ex.endDate,
    image: coverUrl,
    location:
      ex.venue || ex.location
        ? {
            "@type": "Place",
            name: ex.venue || ex.location,
            address: ex.location || undefined,
          }
        : undefined,
    organizer: {
      "@type": "Organization",
      name: "FOEM",
      url: "https://www.foem.co.kr",
    },
  };

  return (
    <div className="bg-[#F6F4EB] min-h-screen" style={{ fontFamily: FONT_BODY }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. 히어로 — heroImage(가로 배너)가 있으면 잘림 없이 원본 비율 전체폭으로, 없으면 풀스크린 포스터 */}
      {ex.heroImage ? (
        <div className="w-full">
          <div className="px-6 pt-6 pb-4">
            <Link
              href="/exhibitions"
              className="text-[11px] tracking-[0.2em] uppercase transition-colors text-[#5a9e72] hover:text-[#268042] focus-visible:outline-2 focus-visible:outline-[#268042]"
            >
              ← Exhibitions
            </Link>
          </div>
          <Image
            src={ex.heroImage}
            alt={ex.title}
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "100%", height: "auto" }}
            priority
            placeholder="blur"
            blurDataURL={getBlurDataUrl(ex.heroImage)}
          />
        </div>
      ) : (
        <div className="relative w-full h-screen bg-[#1A1A1A]">
          <Image
            src={ex.coverImage}
            alt={ex.title}
            fill
            className={`${ex.orientation === "portrait" ? "object-contain" : "object-cover"} object-center`}
            priority
            placeholder="blur"
            blurDataURL={getBlurDataUrl(ex.coverImage)}
          />
          <div className="absolute top-6 left-6 z-10">
            <Link
              href="/exhibitions"
              className="text-[11px] tracking-[0.2em] uppercase transition-colors drop-shadow-sm text-white/70 hover:text-white"
            >
              ← Exhibitions
            </Link>
          </div>
        </div>
      )}

      {/* 2. 전시 정보(좌) + 서문(우) */}
      <section className="max-w-[1200px] mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* 좌: 전시 주제 정보 */}
          <div className="lg:sticky lg:top-24">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#268042] mb-5">
              {statusLabel[ex.status]}
            </p>
            <h1
              className="text-[2.6rem] sm:text-[3.2rem] md:text-[3.8rem] font-bold uppercase text-[#1A1A1A] leading-[0.93] mb-4 tracking-[-0.02em]"
              style={{ fontFamily: FONT_HEADLINE }}
            >
              {/* 쉼표 뒤에서 줄바꿈 (UNTIL NOW, / FROM HERE) */}
              {ex.title.split(/,\s+/).map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <>,<br /></>}
                </span>
              ))}
            </h1>
            {ex.titleEn && (
              <p
                className={`text-lg sm:text-xl md:text-2xl font-bold uppercase text-[#268042] leading-tight tracking-[-0.01em] ${ex.subtitleKo ? "mb-3" : "mb-10"}`}
                style={{ fontFamily: FONT_HEADLINE }}
              >
                {ex.titleEn}
              </p>
            )}
            {ex.subtitleKo && (
              <p
                className="text-base sm:text-lg md:text-xl font-semibold text-[#5a9e72] leading-snug mb-10"
                style={{ wordBreak: "keep-all" }}
              >
                {ex.subtitleKo}
              </p>
            )}

            <div className="space-y-2 text-sm text-[#4A4A4A]">
              <div className="flex gap-3">
                <span className="text-[#9A9A9A] w-16 shrink-0">Date</span>
                <span>{formatDateRange(ex.startDate, ex.endDate)}</span>
              </div>
              {ex.venue && (
                <div className="flex gap-3">
                  <span className="text-[#9A9A9A] w-16 shrink-0">Venue</span>
                  <span>{ex.venue}</span>
                </div>
              )}
              {ex.location && (
                <div className="flex gap-3">
                  <span className="text-[#9A9A9A] w-16 shrink-0">Location</span>
                  <span>{ex.location}</span>
                </div>
              )}
              <div className="flex gap-3">
                <span className="text-[#9A9A9A] w-16 shrink-0">Artists</span>
                <span>{ex.artists.join(", ")}</span>
              </div>
            </div>

            {ex.videoUrl && (
              <div className="mt-10">
                <a
                  href={ex.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#268042] border border-[#268042] px-6 py-3 hover:bg-[#268042] hover:text-[#F6F4EB] transition-all duration-200"
                >
                  View Video ↗
                </a>
              </div>
            )}
          </div>

          {/* 우: 전시 서문 */}
          {hasDescription && (
            <div className="space-y-10">
              {ex.description && (
                <div className="space-y-5 text-[1.02rem] text-[#3A3A3A]">
                  {ex.description.split("\n\n").map((para, i) =>
                    // "# "로 시작하는 문단은 서문 제목 (굵게·크게)
                    para.startsWith("# ") ? (
                      <h2
                        key={i}
                        className="text-xl md:text-2xl font-bold text-[#1A1A1A] leading-snug !mb-8"
                        style={{ fontFamily: FONT_BODY, whiteSpace: "pre-line", wordBreak: "keep-all" }}
                      >
                        {para.slice(2)}
                      </h2>
                    ) : (
                      <p key={i} style={{ lineHeight: "1.9", whiteSpace: "pre-line", wordBreak: "keep-all" }}>
                        {para}
                      </p>
                    )
                  )}
                </div>
              )}
              {ex.descriptionKo && (
                <div className="space-y-5 text-[1.02rem] text-[#3A3A3A] border-t border-[#d4e8da] pt-10">
                  {ex.descriptionKo.split("\n\n").map((para, i) => (
                    <p key={i} style={{ lineHeight: "1.9", whiteSpace: "pre-line", wordBreak: "keep-all" }}>
                      {para}
                    </p>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </section>

      {/* 2.5 출품작 목록 (작가별) */}
      {ex.works && ex.works.length > 0 && <ExhibitionWorks groups={ex.works} title={ex.title} />}

      {/* 3. 전시 사진 — 3열 정사각형, 클릭 시 원본 보기 */}
      {ex.photos && ex.photos.length > 0 && (
        <section className={`max-w-[1400px] mx-auto px-6 pb-28 ${ex.works?.length ? "pt-20" : ""}`}>
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-6">
            Exhibition Views
          </p>
          <ExhibitionGallery
            photos={ex.photos.map((p) =>
              typeof p === "string"
                ? { src: p }
                : { src: p.src, caption: p.caption, captionKo: p.captionKo, orientation: p.orientation }
            )}
            title={ex.title}
          />
        </section>
      )}

    </div>
  );
}
