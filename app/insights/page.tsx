import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Bi from "@/components/Bi";
import { INSIGHTS, insightPath } from "@/lib/insights";
import { buildSeoMetadata, INSIGHTS_SEO } from "@/lib/seo";

export const metadata: Metadata = buildSeoMetadata({ ...INSIGHTS_SEO, path: "/insights" });

export default function InsightsPage() {
  return (
    <div className="bg-white -mb-24">{/* 푸터 위 mt-24 크림 띠를 흰색으로 덮음 */}
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-32 md:pt-32 md:pb-48">
        {/* 소개 — 가운데, 작고 조용하게 */}
        <header className="max-w-xl mx-auto text-center">
          <Bi as="p" className="text-[13px] text-[#8A8A8A]" ko="재료와 기법, 그리고 작가" en="Materials, techniques and artists" />
          <h1 className="mt-1 text-[15px] text-[#1A1A1A]" style={{ fontFamily: "var(--font-body)" }}>
            Insights
          </h1>
          <Bi as="p" className="mt-1 text-[15px] text-[#4A4A4A] leading-relaxed break-keep" ko={INSIGHTS_SEO.intro} en={INSIGHTS_SEO.introEn} />
        </header>

        {/* 2열, 오른쪽 열은 조금 내려서 엇갈리게 */}
        <ul className="mt-24 md:mt-36 grid md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-24 md:gap-y-40">
          {INSIGHTS.map((x, i) => (
            <li key={x.slug} className={i % 2 === 1 ? "md:mt-32" : ""}>
              <Link
                href={insightPath(x)}
                className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268042] focus-visible:ring-offset-8"
              >
                <div className="overflow-hidden bg-[#F2F2F2]">
                  <Image
                    src={x.cover.src}
                    alt={`${x.cover.alt.ko} — ${x.cover.alt.en}`}
                    width={x.cover.width}
                    height={x.cover.height}
                    unoptimized
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                </div>
                <p className="mt-5 flex gap-3 text-[13px] text-[#9A9A9A]">
                  <Bi {...x.category} />
                  <time dateTime={x.date}>{x.date.replaceAll("-", ".")}</time>
                </p>
                <h2
                  className="mt-2 text-xl md:text-[22px] font-normal leading-snug text-[#1A1A1A] break-keep group-hover:text-[#268042] transition-colors duration-200"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <Bi {...x.title} />
                </h2>
                <Bi as="p" className="mt-4 text-[15px] text-[#8A8A8A] leading-relaxed break-keep line-clamp-3" {...x.lead} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
