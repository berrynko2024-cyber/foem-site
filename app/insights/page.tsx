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
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-32 md:pt-24 md:pb-48">
        {/* 제목 — Shop과 같은 모양 */}
        <header>
          <p className="text-xs tracking-[0.2em] uppercase text-[#9A9A9A] mb-4">FOEM Insights</p>
          <h1 className="text-6xl md:text-8xl font-bold uppercase text-black leading-[1.0]" style={{ fontFamily: "var(--font-oswald)" }}>
            Insights
          </h1>
          <Bi as="p" className="text-sm text-[#4A4A4A] leading-relaxed max-w-2xl mt-6 break-keep" ko={INSIGHTS_SEO.intro} en={INSIGHTS_SEO.introEn} />
        </header>

        {/* 2열 — 행마다 사진·제목 높이를 맞춤 */}
        <ul className="mt-16 md:mt-20 grid md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-20 md:gap-y-28">
          {INSIGHTS.map((x) => (
            <li key={x.slug}>
              <Link
                href={insightPath(x)}
                className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268042] focus-visible:ring-offset-8"
              >
                <div className="aspect-[3/2] overflow-hidden bg-[#F2F2F2]">
                  <Image
                    src={x.cover.src}
                    alt={`${x.cover.alt.ko} — ${x.cover.alt.en}`}
                    width={x.cover.width}
                    height={x.cover.height}
                    unoptimized
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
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
