import Link from "next/link";
import { type Artwork } from "@/lib/mockData";
import { artworkPath } from "@/lib/artworkPath";
import MemberPrice from "@/components/MemberPrice";

// 샵/메인 공용 작품 카드 — 원본 비율 그대로(크롭 없음) + 제목
// 가격은 회원에게만 (2026-12-30). 비회원에게는 가격 줄이 보이지 않는다
export default function ArtworkCard({ work }: { work: Artwork }) {
  return (
    <Link href={artworkPath(work)} className="group block">
      <div className="relative overflow-hidden bg-[#F2F2F2]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={work.images[0]}
          alt={work.title}
          loading="lazy"
          className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.02]"
        />
        {work.isSold && (
          <div className="absolute top-3 left-3 bg-black text-white text-[11px] tracking-[0.15em] uppercase px-3 py-1 z-10">
            Sold
          </div>
        )}
      </div>
      <div className="pt-4">
        <h3 className="text-sm font-bold uppercase tracking-wide text-black">
          {work.title}
        </h3>
        {!work.isSold && !work.notForSale && (
          <p className="text-sm uppercase tracking-wide text-[#767676] mt-0.5 empty:hidden">
            <MemberPrice workId={work.id} asLink={false} guest="hide" />
          </p>
        )}
      </div>
    </Link>
  );
}
