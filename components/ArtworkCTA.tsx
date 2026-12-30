"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/store/CartContext";
import InquiryForm from "@/components/InquiryForm";
import type { Artwork } from "@/lib/mockData";
import Bi from "@/components/Bi";
import { PRICE_HIDDEN } from "@/components/Price";
import { useMember, type MemberPriceRow } from "@/components/MemberProvider";

export default function ArtworkCTA({ work }: { work: Artwork }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [showInquiry, setShowInquiry] = useState(false);
  // 가격은 회원에게만 — 로그인한 회원이면 가격을 불러와 장바구니 버튼을 보여준다 (2026-12-30)
  const { user, profileDone, getPrice } = useMember();
  const [fetched, setFetched] = useState<MemberPriceRow | null>(null);
  const row = user && profileDone ? fetched : null;
  useEffect(() => {
    if (!user || !profileDone) return;
    let alive = true;
    getPrice(work.id).then((r) => alive && setFetched(r));
    return () => {
      alive = false;
    };
  }, [user, profileDone, work.id, getPrice]);

  const handleAdd = () => {
    addItem({
      id: work.id,
      title: work.title,
      artist: work.artistName,
      price: row?.price ?? 0,
      currency: ((row?.currency ?? work.currency) || "KRW") as NonNullable<typeof work.currency>,
      image: work.images[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (work.notForSale) return null;

  if (work.isSold) {
    return (
      <div className="w-full py-4 text-center text-xs tracking-[0.15em] uppercase text-[#9A9A9A] border border-[#E8E6E2]">
        <Bi ko="판매 완료된 작품입니다" en="This work has been sold" />
      </div>
    );
  }

  const buyable = row && row.price > 0 && row.price_display !== "문의" && row.price_display !== PRICE_HIDDEN;
  if (!buyable) {
    return (
      <InquiryForm
        artworkId={work.id}
        artworkTitle={work.title}
        artistName={work.artistName}
      />
    );
  }

  return (
    <div className="space-y-3">
      <button
        onClick={handleAdd}
        className={`w-full py-4 text-xs tracking-[0.15em] uppercase font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#F5F3EF] active:scale-[0.98] ${
          added
            ? "bg-[#4A4A4A] text-[#F5F3EF] focus:ring-[#4A4A4A]"
            : "bg-[#1A1A1A] text-[#F5F3EF] hover:bg-[#2D2D2D] focus:ring-[#1A1A1A]"
        }`}
      >
        {added ? <Bi ko="장바구니에 담았습니다 ✓" en="Added to cart ✓" /> : <Bi ko="장바구니 담기" en="Add to cart" />}
      </button>

      <button
        onClick={() => setShowInquiry((prev) => !prev)}
        className="w-full py-3 text-xs tracking-[0.15em] uppercase text-[#4A4A4A] border border-[#E8E6E2]
          hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:ring-offset-2 focus:ring-offset-[#F5F3EF]
          active:scale-[0.98]"
      >
        {showInquiry ? <Bi ko="닫기" en="Close" /> : <Bi ko="구매 문의" en="Inquiry" />}
      </button>

      {showInquiry && (
        <div className="pt-2">
          <InquiryForm
            artworkId={work.id}
            artworkTitle={work.title}
            artistName={work.artistName}
          />
        </div>
      )}
    </div>
  );
}
