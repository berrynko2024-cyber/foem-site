import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Bi from "@/components/Bi";
import { getInsight, insightPath, INSIGHTS, type InsightImage } from "@/lib/insights";
import { buildSeoMetadata } from "@/lib/seo";
import { absoluteUrl, artistId, breadcrumb, jsonLdString, ORG_REF, SITE } from "@/lib/structuredData";

export const dynamicParams = false;

export function generateStaticParams() {
  return INSIGHTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getInsight((await params).slug);
  if (!post) return {};
  return buildSeoMetadata({
    title: post.seoTitle,
    description: post.description,
    path: insightPath(post),
    images: [{ url: post.shareImage, alt: post.cover.alt.ko }],
  });
}

const bodyFont = { fontFamily: "var(--font-body)" };
const linkClass = "text-[#268042] underline underline-offset-4 decoration-[#268042]/40 hover:decoration-[#268042] transition-colors";

function Figure({ image, priority }: { image: InsightImage; priority?: boolean }) {
  const img = (
    <Image
      src={image.src}
      alt={`${image.alt.ko} — ${image.alt.en}`}
      width={image.width}
      height={image.height}
      unoptimized
      loading={priority ? "eager" : "lazy"}
      className="w-full h-auto"
    />
  );
  return (
    <figure style={{ maxWidth: image.height > image.width ? 520 : image.width }}>
      {image.href ? <Link href={image.href}>{img}</Link> : img}
      <figcaption className="mt-3 text-[13px] text-[#9A9A9A] leading-relaxed break-keep"><Bi {...image.caption} /></figcaption>
    </figure>
  );
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getInsight((await params).slug);
  if (!post) notFound();

  const url = `${SITE}${insightPath(post)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title.ko,
        alternativeHeadline: post.title.en,
        description: post.description,
        image: absoluteUrl(post.shareImage),
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        inLanguage: ["ko", "en"],
        mainEntityOfPage: url,
        author: ORG_REF,
        publisher: ORG_REF,
        mentions: post.artists.map((a) => ({ "@type": "Person", "@id": artistId(a.slug), name: a.name.en, url: `${SITE}/artists/${a.slug}` })),
        ...(post.event && {
          about: {
            "@type": "ExhibitionEvent",
            name: post.event.name,
            alternateName: post.event.alternateName,
            startDate: post.event.startDate,
            endDate: post.event.endDate,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: {
              "@type": "Place",
              name: post.event.place,
              address: { "@type": "PostalAddress", addressLocality: post.event.city, addressCountry: post.event.country },
            },
            url: post.event.url,
          },
        }),
      },
      breadcrumb([
        { name: "Insights", path: "/insights" },
        { name: post.title.ko, path: insightPath(post) },
      ]),
    ],
  };

  return (
    <div className="bg-white -mb-24">{/* 푸터 위 mt-24 크림 띠를 흰색으로 덮음 */}
    <article className="max-w-3xl mx-auto px-6 pt-12 pb-32 md:pt-20 md:pb-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      <Link href="/insights" className="text-[13px] text-[#9A9A9A] hover:text-[#1A1A1A] transition-colors">← Insights</Link>
      <header className="mt-16 md:mt-24 mb-14 text-center">
        <p className="flex justify-center gap-3 text-[13px] text-[#9A9A9A]">
          <Bi {...post.category} />
          <time dateTime={post.date}>{post.date.replaceAll("-", ".")}</time>
        </p>
        <h1 className="mt-4 text-3xl md:text-[42px] font-normal leading-tight tracking-[-0.01em] text-[#1A1A1A] break-keep whitespace-pre-line" style={bodyFont}>
          <Bi {...(post.heading ?? post.title)} />
        </h1>
        <Bi as="p" className="mt-8 text-lg text-[#4A4A4A] leading-relaxed break-keep text-left md:text-center" {...post.lead} />
      </header>
      <Figure image={post.cover} priority />

      <div className="text-[1.05rem] text-[#3A3A3A] leading-[1.9] break-keep">
        {post.body.map((block, i) => {
          if (block.type === "h2")
            return (
              <h2 key={i} className="mt-16 mb-4 text-2xl md:text-[26px] font-medium leading-snug text-[#1A1A1A]" style={bodyFont}>
                <Bi {...block.text} />
              </h2>
            );
          if (block.type === "p") return <Bi key={i} as="p" className="mt-4" {...block.text} />;
          if (block.type === "image") return <div key={i} className="mt-8"><Figure image={block.image} /></div>;
          if (block.type === "images")
            return (
              <div key={i} className={`mt-8 grid gap-6 [&_figure]:max-w-none! ${block.images.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {block.images.map((image) => <Figure key={image.src} image={image} />)}
              </div>
            );
          if (block.type === "link")
            return (
              <a
                key={i}
                href={block.href}
                target="_blank"
                rel="noopener"
                className="group mt-14 mx-auto flex w-fit flex-col items-center gap-2 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268042] focus-visible:ring-offset-4"
              >
                <Image
                  src={block.image.src}
                  alt={block.image.alt}
                  width={block.image.width}
                  height={block.image.height}
                  unoptimized
                  loading="lazy"
                  className="w-[200px] h-auto transition-transform duration-200 group-hover:scale-105 group-active:scale-[0.98]"
                />
                <span className="text-[13px] text-[#9A9A9A] group-hover:text-[#268042] transition-colors">
                  <Bi {...block.label} /> ↗
                </span>
              </a>
            );
          if (block.type === "list")
            return (
              <ul key={i} className="mt-4 space-y-2 list-disc pl-5 marker:text-[#BDBDBD]">
                {block.items.map((item) => <li key={item.en}><Bi {...item} /></li>)}
              </ul>
            );
          return (
            <div key={i} className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-[15px] leading-relaxed">
                <thead>
                  <tr className="border-b border-[#1A1A1A] text-[#1A1A1A]">
                    {block.head.map((cell, c) => (c === 0 ? <td key={c} /> : <th key={c} scope="col" className="py-3 pr-4 font-semibold"><Bi {...cell} /></th>))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row[0].en} className="border-b border-[#EBEBEB] align-top">
                      {row.map((cell, c) =>
                        c === 0 ? (
                          <th key={c} scope="row" className="py-3 pr-4 font-normal text-[#8A8A8A] whitespace-nowrap"><Bi {...cell} /></th>
                        ) : (
                          <td key={c} className="py-3 pr-4"><Bi {...cell} /></td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>

      {/* 정보 다음에 작가로 연결 */}
      <section className="mt-24 pt-12 border-t border-[#EBEBEB]">
        <h2 className="text-2xl md:text-[26px] font-medium leading-snug text-[#1A1A1A] break-keep" style={bodyFont}>
          <Bi {...post.artistsTitle} />
        </h2>
        <div className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-12">
          {post.artists.map((a) => (
            <div key={a.slug} className="break-keep">
              <h3 className="text-2xl md:text-[26px] font-semibold text-[#1A1A1A]" style={bodyFont}><Bi {...a.name} /></h3>
              <Bi as="p" className="mt-3 text-base text-[#3A3A3A] leading-relaxed" {...a.text} />
              <ul className="mt-4 space-y-2 text-[15px]">
                {a.works.map((w) => <li key={w.href}><Link href={w.href} className={linkClass}><Bi {...w.label} /></Link></li>)}
              </ul>
              {/* 전시 상세 "Artist Page" 버튼과 같은 모양 */}
              <Link
                href={`/artists/${a.slug}`}
                className="mt-6 inline-flex items-center gap-2 border border-[#268042] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#268042] hover:bg-[#268042] hover:text-[#F6F4EB] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268042] transition-[background-color,color,transform] duration-200"
              >
                {/* "유리작가 이영재" → "이영재 작가 페이지" (링크 글자에 이름이 들어가야 검색에 좋음) */}
                <Bi ko={`${a.name.ko.split(" ").pop()} 작가 페이지`} en={a.name.en} /> →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {post.sources.length > 0 && (
        <p className="mt-16 text-[13px] text-[#9A9A9A] leading-relaxed">
          <Bi ko="참고" en="Sources" />:{" "}
          {post.sources.map((s, i) => (
            <span key={s.url}>{i > 0 && ", "}<a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{s.label}</a></span>
          ))}
        </p>
      )}
    </article>
    </div>
  );
}
