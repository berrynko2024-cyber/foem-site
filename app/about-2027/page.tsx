import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Bi from "@/components/Bi";
import HeroLetters from "@/components/HeroLetters";
import ArtistPairs from "@/components/ArtistPairs";
import MailingListForm from "@/components/MailingListForm";

// 2027 리뉴얼 시안 — 확정되면 /about으로 옮기고 이 주소는 지울 것
export const metadata: Metadata = {
  title: "About (2027 시안)",
  robots: { index: false, follow: false },
};

const textLink =
  "inline-block text-sm font-semibold text-[#268042] border-b border-[#268042] pb-0.5 hover:opacity-60 active:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#268042] transition-opacity duration-200";

function Caption({ n, children }: { n: string; children: ReactNode }) {
  return (
    <div className="text-xs leading-relaxed text-[#4A4A4A]">
      <p className="font-semibold text-[#1A1A1A] mb-1">{n}</p>
      {children}
    </div>
  );
}

export default function About2027Page() {
  return (
    <div className="bg-[#F6F4EB]">
      {/* 첫 화면 — 화면보다 조금 길어서 제목이 아래에 걸친다 */}
      <section className="relative h-[112svh] md:h-[128svh] overflow-hidden">
        <Image
          src="/about/hero-gallery.jpg"
          alt="베티문 사진전이 열린 전시장 전경"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <HeroLetters
          lines={["Field of", "Emotions"]}
          className="absolute inset-x-0 bottom-[5svh] text-center uppercase font-bold text-[#268042] text-[23vw] md:text-[12.5vw] leading-[1.08] tracking-[-0.03em]"
        />
      </section>

      {/* 소개 */}
      <section className="px-5 md:px-8 py-20 md:py-32 grid md:grid-cols-12 gap-x-6 gap-y-12">
        <figure className="md:col-span-6">
          <div className="relative aspect-square">
            <Image src="/about/betty-hands.jpg" alt="사진을 들고 살펴보는 베티문의 손" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[4%_50%]" />
          </div>
          <figcaption className="mt-3 text-xs font-semibold text-[#1A1A1A]">[01]</figcaption>
        </figure>

        <div className="md:col-span-6 flex flex-col justify-between gap-16">
          <div className="md:pl-[33%]">
            <Bi
              as="p"
              className="text-xl md:text-2xl font-medium text-[#268042] leading-relaxed break-keep"
              ko="포엠(FOEM, Field of Emotions)은 감각과 의미 사이를 탐구하는 작가들과 함께하는 서울의 컨템포러리 아트 갤러리입니다."
              en="FOEM — Field of Emotions — is a Seoul-based contemporary art gallery dedicated to artists whose work navigates the terrain between sensation and meaning."
            />
            <Bi
              as="p"
              className="mt-8 text-base text-[#4A4A4A] leading-relaxed break-keep"
              ko="예술은 감정을 가장 직접적으로 전하는 언어라는 믿음에서 출발해, 한국과 해외에서 활동하는 회화·사진·조각·유리 작가들을 엄선해 소개합니다. 작업실에서 전시장까지 작가와 긴밀히 협업하며, 작품을 전 세계 컬렉터와 기관에 연결합니다."
              en="Founded with a belief that art is a direct transmission of feeling, FOEM represents a carefully selected group of painters, photographers, and multidisciplinary artists working across Korea and beyond. We collaborate closely with our artists from studio to exhibition, connecting their work with collectors and institutions worldwide."
            />
            <Link href="/shop" className={`${textLink} mt-8`}>
              <Bi ko="작품 보기" en="See the works" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 items-end">
            <div className="space-y-5 pb-7">
              <Caption n="01">
                <Bi ko="작업실의 베티문" en="Betty Moon in the studio" />
              </Caption>
              <Caption n="02">
                <Bi ko="포지션스 베를린 2026, 포엠 부스" en="FOEM booth, Positions Berlin 2026" />
              </Caption>
            </div>
            <figure className="md:col-start-3">
              <div className="relative aspect-[9/16]">
                <Image src="/about/berlin-booth.jpg" alt="포지션스 베를린 2026 포엠 부스에 걸린 사진 작품들" fill sizes="(min-width: 768px) 17vw, 50vw" className="object-cover object-bottom" />
              </div>
              <figcaption className="mt-3 text-xs font-semibold text-[#1A1A1A]">[02]</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <ArtistPairs />

      {/* 방문 */}
      <section className="border-t border-[#d4e8da] px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-x-px gap-y-16">
        <div>
          <h2 className="text-3xl md:text-4xl text-[#268042]" style={{ fontFamily: "var(--font-playfair)" }}>Seoul</h2>
          <Bi as="p" className="mt-6 text-base text-[#4A4A4A]" ko="서울특별시 강남구 논현로69길 8" en="8 Nonhyeon-ro 69-gil, Gangnam-gu, Seoul" />
          <Bi as="p" className="mt-1 text-base text-[#4A4A4A]" ko="화–토 오전 11시 – 오후 6시" en="Tuesday – Saturday, 11 am – 6 pm" />
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            <a href="mailto:berrynko2024@gmail.com" className={textLink}><Bi ko="메일 보내기" en="Email us" /></a>
            <a href="https://www.instagram.com/foem_korea/" target="_blank" rel="noopener noreferrer" className={textLink}>Instagram</a>
            <a href="https://www.youtube.com/@foemart" target="_blank" rel="noopener noreferrer" className={textLink}>YouTube</a>
          </div>
        </div>
        <div className="md:pl-8">
          <h2 className="text-3xl md:text-4xl text-[#268042]" style={{ fontFamily: "var(--font-playfair)" }}>Stay in the field.</h2>
          <Bi
            as="p"
            className="mt-6 mb-8 text-base text-[#4A4A4A] leading-relaxed max-w-md break-keep"
            ko="메일링 리스트에 등록하시면 갤러리 소식과 전시 안내, 작가 이야기를 가장 먼저 보내드립니다."
            en="Join our mailing list to be among the first to receive gallery news, exhibition announcements, and artist updates."
          />
          <MailingListForm />
        </div>
      </section>
    </div>
  );
}
