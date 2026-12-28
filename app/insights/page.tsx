import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Bi from "@/components/Bi";
import { INSIGHTS, insightPath } from "@/lib/insights";
import { buildSeoMetadata, INSIGHTS_SEO } from "@/lib/seo";

export const metadata: Metadata = buildSeoMetadata({ ...INSIGHTS_SEO, path: "/insights" });

export default function InsightsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <h1 className="text-6xl md:text-8xl font-bold uppercase text-[#268042] leading-[1.0]" style={{ fontFamily: "var(--font-oswald)" }}>
        Insights
      </h1>
      <Bi as="p" className="mt-6 max-w-xl text-base text-[#4A4A4A] leading-relaxed break-keep" ko={INSIGHTS_SEO.intro} en={INSIGHTS_SEO.introEn} />

      <ul className="mt-16 space-y-16">
        {INSIGHTS.map((x) => (
          <li key={x.slug}>
            <Link href={insightPath(x)} className="group grid md:grid-cols-12 gap-x-10 gap-y-6 md:items-center">
              <Image
                src={x.cover.src}
                alt={`${x.cover.alt.ko} — ${x.cover.alt.en}`}
                width={x.cover.width}
                height={x.cover.height}
                unoptimized
                className="w-full h-auto md:col-span-7"
              />
              <div className="md:col-span-5">
                <h2 className="text-2xl md:text-4xl font-semibold leading-snug break-keep group-hover:opacity-70 transition-opacity" style={{ fontFamily: "var(--font-body)" }}>
                  <Bi {...x.title} />
                </h2>
                <Bi as="p" className="mt-4 text-base text-[#4A4A4A] leading-relaxed break-keep" {...x.lead} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
