import { Metadata } from "next";
import { buildSeoMetadata, ABOUT_SEO } from "@/lib/seo";
import Bi from "@/components/Bi";
import { FAQ } from "@/lib/faq";
import { jsonLdString } from "@/lib/structuredData";

export const metadata: Metadata = buildSeoMetadata({ ...ABOUT_SEO, path: "/about" });

export default function AboutPage() {
  return (
    <div className="bg-[#F6F4EB] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">

        {/* Hero */}
        <div className="mb-14">
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-4">
            FOEM
          </p>
          <h1
            className="text-6xl md:text-8xl font-bold uppercase text-[#1A1A1A] leading-[1.0]"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            About
          </h1>
        </div>

        {/* Introduction */}
        <div className="border-t border-[#d4e8da] py-16 md:py-20">
          <Bi
            as="p"
            className="text-xl md:text-2xl font-medium text-[#268042] leading-relaxed max-w-3xl break-keep"
            ko="포엠(FOEM, Field of Emotions)은 감각과 의미 사이를 탐구하는 작가들과 함께하는 서울의 컨템포러리 아트 갤러리입니다."
            en="FOEM — Field of Emotions — is a Seoul-based contemporary art gallery dedicated to artists whose work navigates the terrain between sensation and meaning."
          />
          <Bi
            as="p"
            className="text-base text-[#4A4A4A] leading-relaxed max-w-2xl mt-8 break-keep"
            ko="예술은 감정을 가장 직접적으로 전하는 언어라는 믿음에서 출발해, 한국과 해외에서 활동하는 회화·사진·조각·유리 작가들을 엄선해 소개합니다. 작업실에서 전시장까지 작가와 긴밀히 협업하며, 작품을 전 세계 컬렉터와 기관에 연결합니다."
            en="Founded with a belief that art is a direct transmission of feeling, FOEM represents a carefully selected group of painters, photographers, and multidisciplinary artists working across Korea and beyond. We collaborate closely with our artists from studio to exhibition, connecting their work with collectors and institutions worldwide."
          />
        </div>

        {/* Location & Contact */}
        <div className="border-t border-[#d4e8da] py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-6">
              Visit
            </p>
            <p
              className="text-xl text-[#268042] mb-4 leading-snug"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Seoul
            </p>
            <Bi
              as="p"
              className="text-sm text-[#4A4A4A] leading-relaxed mb-6"
              ko="서울특별시 강남구 논현로69길 8"
              en="8 Nonhyeon-ro 69-gil, Gangnam-gu, Seoul"
            />
            <p className="text-xs tracking-[0.15em] uppercase text-[#9A9A9A]">
              <Bi ko="화–토 오전 11시 – 오후 6시" en="Tuesday – Saturday, 11 am – 6 pm" />
            </p>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-6">
              Contact
            </p>
            <div className="space-y-3">
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#9A9A9A] mb-1">
                  Email
                </p>
                <a
                  href="mailto:berrynko2024@gmail.com"
                  className="text-sm text-[#268042] hover:opacity-60 transition-opacity duration-200"
                >
                  berrynko2024@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#9A9A9A] mb-1">
                  Instagram
                </p>
                <a
                  href="https://www.instagram.com/foem_korea/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#268042] hover:opacity-60 transition-opacity duration-200"
                >
                  @foem_korea
                </a>
              </div>
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#9A9A9A] mb-1">
                  YouTube
                </p>
                <a
                  href="https://www.youtube.com/@foemart"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#268042] hover:opacity-60 transition-opacity duration-200"
                >
                  @foemart
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ — 문구는 lib/faq.ts */}
        <div className="border-t border-[#d4e8da] py-16 md:py-20">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: jsonLdString({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: FAQ.map(({ q, a }) => ({
                  "@type": "Question",
                  name: q,
                  acceptedAnswer: { "@type": "Answer", text: a },
                })),
              }),
            }}
          />
          <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A] mb-6">FAQ</p>
          <h2
            className="text-2xl md:text-3xl font-bold text-[#268042] mb-10 leading-tight"
            style={{ fontFamily: "var(--font-body)" }}
          >
            자주 묻는 질문
          </h2>
          <dl className="max-w-3xl space-y-8">
            {FAQ.map(({ q, a }) => (
              <div key={q}>
                <dt className="text-base font-medium text-[#1A1A1A] mb-2 break-keep">{q}</dt>
                <dd className="text-sm text-[#4A4A4A] leading-relaxed break-keep">{a}</dd>
              </div>
            ))}
          </dl>
        </div>

      </div>
    </div>
  );
}
