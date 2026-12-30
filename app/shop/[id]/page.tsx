import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getArtworkById, artworks, artists } from "@/lib/mockData";
import ArtworkCTA from "@/components/ArtworkCTA";
import ArtworkImageGallery from "@/components/ArtworkImageGallery";
import ArtworkChat from "@/components/ArtworkChat";
import { supabase, mapDbArtworkToArtwork, ARTWORK_PUBLIC_COLUMNS } from "@/lib/supabase";
import { getBlurDataUrl } from "@/lib/blurUrl";
import { artistLabelKo, artworkSeo, buildSeoMetadata } from "@/lib/seo";
import { seriesNote } from "@/lib/artistProfile";
import { artworkPath } from "@/lib/artworkPath";
import Bi from "@/components/Bi";
import MemberPrice from "@/components/MemberPrice";
import { bilingual } from "@/lib/translations";
import { SITE, ORG_REF, absoluteUrl, artistId, breadcrumb, jsonLdString } from "@/lib/structuredData";

// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

export async function generateStaticParams() {
  const { data } = await supabase.from("artworks").select("id, slug");
  if (data && data.length > 0) {
    return data.map((a) => ({ id: a.slug ?? a.id }));
  }
  return artworks.map((a) => ({ id: a.slug ?? a.id }));
}

// URL 세그먼트는 slug(bettymoon-murmur, 대소문자 무관) 또는 예전 id(w82) 둘 다 받는다.
// 표준 주소(slug)와 다르게 들어오면 페이지에서 308으로 표준 주소로 보낸다
async function getArtwork(rawKey: string) {
  const key = decodeURIComponent(rawKey);
  const slugKey = key.toLowerCase();
  const { data: bySlug } = await supabase.from("artworks").select(ARTWORK_PUBLIC_COLUMNS).eq("slug", slugKey).maybeSingle();
  const { data } = bySlug
    ? { data: bySlug }
    : await supabase.from("artworks").select(ARTWORK_PUBLIC_COLUMNS).eq("id", key).maybeSingle();
  if (data) return mapDbArtworkToArtwork(data);
  return artworks.find((a) => a.slug === slugKey) ?? getArtworkById(key);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const work = await getArtwork(id);
  if (!work) return {};

  const artistSlug = artists.find((a) => a.id === work.artistId)?.slug;
  const { title, description } = artworkSeo(work, artistSlug);

  return buildSeoMetadata({
    title,
    description,
    path: artworkPath(work),
    images: work.images[0] ? [{ url: work.images[0], alt: work.title }] : undefined,
  });
}

export default async function ArtworkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const work = await getArtwork(id);
  if (!work) notFound();
  if (id !== (work.slug ?? work.id)) permanentRedirect(artworkPath(work));

  // Related works 조회 (동일 카테고리)
  const { data: dbRelated } = await supabase
    .from("artworks")
    .select(ARTWORK_PUBLIC_COLUMNS)
    .eq("category", work.category)
    .neq("id", work.id)
    .limit(10);

  const mappedRelated = dbRelated ? dbRelated.map(mapDbArtworkToArtwork) : [];
  const related = (mappedRelated.length > 0 ? mappedRelated : artworks.filter((a) => a.category === work.category && a.id !== work.id))
    .filter((a) => a && a.images && a.images[0] && a.images[0].startsWith('/artworks/'))
    .slice(0, 3);

  // 가격은 회원 전용(2026-12-30)이라 검색엔진용 정보에도 가격(offer)을 넣지 않는다
  const hasOffer = false;
  const artistSlug = artists.find((a) => a.id === work.artistId)?.slug;
  const nameKo = artistLabelKo(artistSlug);
  const note = seriesNote(work);
  const workUrl = `${SITE}${artworkPath(work)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": hasOffer ? ["Product", "VisualArtwork"] : "VisualArtwork",
        "@id": `${workUrl}#artwork`,
        name: work.title,
        alternateName: work.title_ko && work.title_ko !== work.title ? work.title_ko : undefined,
        description: artworkSeo(work, artistSlug).description,
        image: absoluteUrl(work.images[0]),
        url: workUrl,
        category: work.category,
        artMedium: work.medium || undefined,
        size: work.dimensions || undefined,
        dateCreated: work.year ? String(work.year) : undefined,
        creator: {
          "@type": "Person",
          "@id": artistSlug ? artistId(artistSlug) : undefined,
          name: work.artistName,
          url: artistSlug ? `${SITE}/artists/${artistSlug}` : undefined,
        },
        // 가격이 "문의"(0원)인 작품은 offers를 넣지 않는다 — 넣으면 검색엔진에 0원으로 전달됨
        offers:
          hasOffer
            ? {
                "@type": "Offer",
                availability: work.isSold ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
                price: work.price,
                priceCurrency: work.currency || "KRW",
                itemCondition: "https://schema.org/NewCondition",
                url: workUrl,
                seller: ORG_REF,
              }
            : undefined,
      },
      breadcrumb([
        { name: "Shop", path: "/shop" },
        { name: work.title, path: artworkPath(work) },
      ]),
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-[#9A9A9A] mb-10">
          <Link href="/shop" className="hover:text-[#1A1A1A] transition-colors">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#4A4A4A]">{work.title}</span>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Image */}
          <ArtworkImageGallery
            images={work.images}
            title={work.title}
            orientation={work.orientation}
            isSold={work.isSold}
            fillFrame={work.fillFrame}
          />

          {/* Details */}
          <div className="lg:sticky lg:top-24">
            <Link
              href={`/artists/${artists.find((a) => a.id === work.artistId)?.slug ?? ""}`}
              className="text-[11px] tracking-[0.15em] uppercase text-[#9A9A9A] hover:text-[#1A1A1A] transition-colors mb-3 block"
            >
              {nameKo ? `${nameKo} ${work.artistName}` : work.artistName}
            </Link>

            <h1
              className="text-3xl md:text-4xl font-normal text-[#1A1A1A] mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {work.title}
            </h1>
            {work.title_ko && work.title_ko !== work.title && (
              <p lang="ko" className="-mt-2 mb-4 text-base text-[#4A4A4A]">{work.title_ko}</p>
            )}

            {/* Emotion tags */}
            {work.emotions && work.emotions.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-6">
                {work.emotions.map((e) => (
                  <span
                    key={e}
                    className="text-[10px] tracking-[0.12em] uppercase text-[#268042] border border-[#d4e8da] px-2.5 py-1"
                  >
                    {e}
                  </span>
                ))}
              </div>
            )}

            {/* 가격은 회원 전용 (2026-12-30) — 비회원에게는 로그인 안내 */}
            {!work.notForSale && (
              <p className={`mb-8 ${work.isSold ? "text-2xl font-medium text-[#1A1A1A]" : "text-2xl font-medium text-[#1A1A1A] [&_a]:text-sm [&_a]:font-normal [&_a]:text-[#4A4A4A]"}`}>
                {work.isSold ? "Sold Out" : <MemberPrice workId={work.id} />}
              </p>
            )}

            {/* Metadata */}
            <div className="border-t border-[#E8E6E2] py-6 grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Year", value: String(work.year) },
                ...(work.medium ? [{ label: "Medium", value: work.medium }] : []),
                ...(work.dimensions ? [{ label: "Dimensions", value: work.dimensions }] : []),
                ...(work.notForSale ? [] : [{ label: "Availability", value: work.isSold ? "Sold" : work.stock > 1 ? `${work.stock} available` : "1 of 1" }]),
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[11px] tracking-[0.12em] uppercase text-[#9A9A9A] mb-1">{label}</p>
                  <p className="text-sm text-[#1A1A1A]">{value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            {(work.description_ko || work.description) && (
              <Bi
                as="p"
                className="mb-6 text-sm text-[#4A4A4A] leading-relaxed whitespace-pre-line"
                {...bilingual(work.description, work.description_ko)}
              />
            )}

            {/* 연작 설명 — lib/artistProfile.ts */}
            {note && <Bi as="p" className="mb-6 text-sm text-[#4A4A4A] leading-relaxed break-keep" {...note} />}

            {/* Artist statement */}
            {work.artistStatement && (
              <div className="mb-8 border-l-2 border-[#d4e8da] pl-4">
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#9A9A9A] mb-2">
                  <Bi ko="작가의 말" en="Artist’s note" />
                </p>
                {(() => {
                  const note = bilingual(work.artistStatement);
                  return (
                    <Bi
                      as="p"
                      className="text-sm text-[#4A4A4A] leading-relaxed"
                      ko={note.ko && `“${note.ko}”`}
                      en={note.en && `“${note.en}”`}
                    />
                  );
                })()}
              </div>
            )}

            {/* CTA */}
            {work.artistId !== "a2" && <ArtworkCTA work={work} />}

            {/* AI Chat */}
            <ArtworkChat artworkId={work.id} artworkTitle={work.title} />

            {work.artistId !== "a2" && !work.notForSale && (
              <p className="text-[11px] text-[#9A9A9A] mt-4 text-center">
                <Bi ko="해외 배송 가능 · 정품 인증서 포함" en="Worldwide shipping · Certificate of authenticity included" />
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Related works */}
      {related.length > 0 && (
        <section className="border-t border-[#E8E6E2] bg-[#EFEDE8]">
          <div className="max-w-7xl mx-auto px-6 py-20">
            <h2
              className="text-2xl font-normal text-[#1A1A1A] mb-10"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              More in {work.category}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#E8E6E2]">
              {related.map((r) => (
                <Link key={r.id} href={artworkPath(r)} className="group bg-[#EFEDE8] overflow-hidden block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#E8E6E2]">
                    <Image
                      src={r.images[0]}
                      alt={r.title}
                      fill
                      className={`${(r.orientation === 'landscape' || r.orientation === 'square') && !r.fillFrame ? 'object-contain' : 'object-cover'} transition-transform duration-700 group-hover:scale-[1.03]`}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      placeholder="blur"
                      blurDataURL={getBlurDataUrl(r.images[0])}
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] tracking-[0.15em] uppercase text-[#9A9A9A] mb-1">{r.artistName}</p>
                    <h3
                      className="text-base font-normal text-[#1A1A1A]"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {r.title}
                    </h3>
                    <p className="text-sm text-[#4A4A4A] mt-1">
                      {r.isSold ? "Sold Out" : <MemberPrice workId={r.id} asLink={false} guest="hide" />}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
