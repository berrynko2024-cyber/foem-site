import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Bi from "@/components/Bi";
import LoopClip from "@/components/LoopClip";
import { artistLabelKo } from "@/lib/seo";

const textLink =
  "inline-block text-sm font-semibold text-[#268042] border-b border-[#268042] pb-0.5 hover:opacity-60 active:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#268042] transition-opacity duration-200";

/** 작품 사진 + 작업 영상 반반. framed면 작품을 자르지 않고 여백 안에 통째로 보여준다. flip이면 좌우를 바꾼다(휴대폰에서는 위아래). */
function Pair({
  image, alt, position, framed, clip, clipLabel, flip, name, slug, ko, en, work,
}: {
  image: string; alt: string; position?: string; framed?: boolean; clip: string; clipLabel: string; flip?: boolean;
  name: string; slug: string; ko: string; en: string; work: ReactNode;
}) {
  return (
    <section>
      <div className="grid md:grid-cols-2 gap-px">
        <div className={`relative aspect-square ${framed ? "bg-white" : ""} ${flip ? "md:order-2" : ""}`}>
          <Image src={image} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className={framed ? "object-contain p-[9%]" : "object-cover"} style={{ objectPosition: position }} />
        </div>
        <div className="relative aspect-square">
          <LoopClip src={`/about/${clip}.mp4`} poster={`/about/${clip}.jpg`} label={clipLabel} />
        </div>
      </div>
      <div className="px-5 md:px-8 pt-6 pb-24 md:pb-36 grid md:grid-cols-2 gap-x-px gap-y-6">
        <div className={`text-xs leading-relaxed text-[#4A4A4A] ${flip ? "md:order-2 md:pl-8" : ""}`}>{work}</div>
        <div className={flip ? "" : "md:pl-8"}>
          <h2 className="text-3xl md:text-4xl text-[#268042] leading-tight" style={{ fontFamily: "var(--font-playfair)" }}>
            {name}
          </h2>
          <Bi as="p" className="mt-4 text-base text-[#4A4A4A] leading-relaxed max-w-md break-keep" ko={ko} en={en} />
          <Link href={`/artists/${slug}`} className={`${textLink} mt-6`}>
            <Bi ko={`${artistLabelKo(slug) ?? "작가"} 보기`} en={`Meet ${name}`} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ArtistPairs() {
  return (
    <>
      <Pair
        framed
        image="/artworks/betty-moon/table-is-ready.jpg"
        alt="베티문, Table is Ready — 창가 식탁에 빛이 드는 사진"
        clip="betty-studio"
        clipLabel="숲길에서 카메라를 들고 사진을 찍는 베티문의 영상"
        name="Betty Moon"
        slug="betty-moon"
        ko="베티문은 사물과 조용히 교감하는 순간을 기다립니다. 공기의 결이 바뀌는 짧은 순간에 셔터를 누릅니다."
        en="Betty Moon waits for a quiet moment of communion with the subject, and presses the shutter as the texture of the air begins to shift."
        work={<><p className="font-semibold text-[#1A1A1A]">Betty Moon</p><p>Table is Ready</p><p>Archival pigment print on creamish paper, 80 × 47 cm, 2020</p></>}
      />

      <Pair
        flip
        image="/artworks/byeong-gwan-seo/the-forbidden-fruit-25x25x34.jpg"
        alt="서병관, 선악과 — 철로 만든 사과 조각"
        clip="seo-studio"
        clipLabel="철을 용접해 사과를 만드는 서병관 작가의 작업 영상"
        name="Byeong Gwan Seo"
        slug="byeong-gwan-seo"
        ko="서병관은 철선을 하나씩 용접해 사과의 형태를 만듭니다. 비어 있는 안쪽까지 작품이 됩니다."
        en="Byeong Gwan Seo welds iron wire, strand by strand, into the shape of an apple. The empty space inside is part of the work."
        work={<><p className="font-semibold text-[#1A1A1A]">Byeong Gwan Seo</p><Bi as="p" ko="선악과" en="The Forbidden Fruit" /><p>Steel, acetylene welding, 25 × 25 × 34 cm, 2022</p></>}
      />

      <Pair
        image="/artworks/youngjae-lee/afternoon-l.jpg"
        alt="이영재, afternoon — 빛이 통과하는 주황색 유리 집"
        position="22% 50%"
        clip="lee-studio"
        clipLabel="집 모양 원형을 다듬고 틀을 만드는 이영재 작가의 작업 영상"
        name="Young Jae Lee"
        slug="young-jae-lee"
        ko="이영재는 손으로 깎은 작은 집을 유리로 옮깁니다. 빛이 지나가면 집 안에 시간이 생깁니다."
        en="Young Jae Lee carves small houses by hand, then casts them in glass. When light passes through, time enters the room."
        work={<><p className="font-semibold text-[#1A1A1A]">Young Jae Lee</p><p>afternoon</p><p>Glass casting, 23 × 11.5 × 27 cm, 2023</p></>}
      />

      <Pair
        flip
        image="/artworks/junghoon-jung/kairos-23-1.jpg"
        alt="정정훈, Kairos 23-1 — 검은 면과 흰 면의 삼각뿔 위에 얹힌 투명한 유리"
        position="50% 60%"
        clip="jung-studio"
        clipLabel="뜨거운 유리를 불고 다듬는 정정훈 작가의 작업 영상"
        name="Junghoon Jung"
        slug="junghoon-jung"
        ko="정정훈은 뜨거운 유리를 불어 형태를 만듭니다. 중력과 원심력이 맞서는 순간이 유리 안에 그대로 굳습니다."
        en="Junghoon Jung blows molten glass into form. The moment when gravity and centrifugal force meet sets inside the glass."
        work={<><p className="font-semibold text-[#1A1A1A]">Junghoon Jung</p><p>Kairos 23-1</p><p>Glass, aluminium, 29 × 20 × 36 cm, 2023</p></>}
      />
    </>
  );
}
