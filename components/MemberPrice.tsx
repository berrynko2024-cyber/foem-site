"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Bi from "@/components/Bi";
import Price, { PRICE_HIDDEN } from "@/components/Price";
import { useMember, type MemberPriceRow } from "@/components/MemberProvider";

/**
 * 회원 전용 가격 (2026-12-30). 비회원에게는 "로그인하면 가격 확인" 안내만 보인다.
 * 가격 값은 공개 페이지 HTML에 들어가지 않고, 로그인한 회원의 브라우저가 DB에서 직접 읽는다.
 * guest="hide": 작품 목록 카드처럼 비회원에게는 아무것도 보이지 않게 할 때
 * asLink=false: 카드처럼 이미 링크 안에 있을 때 (링크 안에 링크를 넣을 수 없음)
 */
export default function MemberPrice({ workId, asLink = true, guest = "prompt" }: { workId: string; asLink?: boolean; guest?: "prompt" | "hide" }) {
  const { user, profileDone, getPrice } = useMember();
  const pathname = usePathname();
  const [row, setRow] = useState<MemberPriceRow | null | undefined>(undefined);

  useEffect(() => {
    if (!user || !profileDone) return;
    let alive = true;
    getPrice(workId).then((r) => alive && setRow(r));
    return () => {
      alive = false;
    };
  }, [user, profileDone, workId, getPrice]);

  if (user === undefined) return <span className="opacity-0">…</span>;

  if (!user || !profileDone) {
    if (guest === "hide") return null;
    const label = <Bi ko="회원 전용 가격 · 로그인" en="Members' price · Sign in" />;
    return asLink ? (
      <Link
        href={`/login?next=${encodeURIComponent(pathname)}`}
        className="underline underline-offset-4 decoration-[#d4e8da] hover:text-[#268042] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268042] transition-colors duration-200"
      >
        {label}
      </Link>
    ) : (
      <span>{label}</span>
    );
  }

  if (row === undefined) return <span className="opacity-40">…</span>;
  if (!row) return null;
  // 가격을 따로 정하지 않은 작품(비공개·문의)은 회원에게 "문의"로 보인다
  const priceDisplay = row.price_display === PRICE_HIDDEN ? "문의" : row.price_display ?? undefined;
  return <Price work={{ price: row.price, priceDisplay, notForSale: false }} />;
}
