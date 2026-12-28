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
            ko="포엠(FOEM, Field of Emotions)은 한국 동시대 작가를 세계에 소개하는 서울의 컨템포러리 아트 갤러리입니다. 회화와 사진, 조각에서 유리·철·도자·자개를 다루는 공예까지, 재료와 장르의 경계를 넘어 감정을 전하는 작업을 선보입니다."
            en="FOEM (Field of Emotions) is a contemporary art gallery in Seoul, presenting Korean artists to an international audience. Its program ranges from painting, photography and sculpture to craft in glass, iron, ceramics and mother-of-pearl, bringing together work that carries emotion across materials and genres."
          />
          <Bi
            as="p"
            className="text-base text-[#4A4A4A] leading-relaxed max-w-2xl mt-8 break-keep"
            ko="포엠은 해외 아트페어에 작가와 함께 나가 세계 각국의 컬렉터, 기관과 만납니다. 온라인 플랫폼에서는 작품과 전시를 상시 소개하고, 4K 아티스트 필름으로 작업실과 제작 과정을 기록합니다. 작품 한 점을 넘어 작가의 세계를 오래 알리는 것이 포엠의 일입니다."
            en="FOEM takes its artists to art fairs abroad, where their work meets collectors and institutions. Its online platform presents works and exhibitions year-round, and its 4K artist films document the studio and the making of each work. Beyond the single artwork, FOEM is committed to building lasting recognition for its artists."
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
