import type { ReactNode } from "react";
import Bi from "@/components/Bi";

/**
 * 작가 라인업 "준비 중" 페이드 처리 (2026-12, 2027 라인업 준비 기간).
 * 켜고 끄기: true → 작가 목록을 흐리게 덮고 안내 문구 표시 / false → 원래대로.
 * 메인: 히어로·아트페어 하이라이트 아래 전부(영상·작품·작가·인용·뉴스레터) / /artists 목록 페이지.
 * /shop 목록(제목 아래 필터·작품 그리드) / /video 목록. 개별 작가 페이지·작품 상세(/shop/[id])는 그대로 열림.
 */
export const ARTIST_LINEUP_PREPARING = false;

export default function LineupComingSoon({ children }: { children: ReactNode }) {
  if (!ARTIST_LINEUP_PREPARING) return <>{children}</>;

  return (
    <div className="relative">
      {/* 가려지는 내용: 강한 블러 + 흐리게, 클릭·키보드 포커스 막음 */}
      <div
        inert
        aria-hidden="true"
        className="select-none pointer-events-none opacity-30 blur-[28px] overflow-hidden"
      >
        {children}
      </div>

      {/* 안내 문구 — 스크롤 중에도 화면 가운데쯤 머물도록 sticky */}
      <div className="absolute inset-0 flex justify-center">
        <div className="sticky top-[25vh] h-fit pt-16 md:pt-24 px-6 text-center">
          <p className="text-xs md:text-sm tracking-[0.35em] uppercase text-[#5a9e72] mb-5">
            2027 Artist Lineup
          </p>
          <p
            className="text-7xl md:text-[10rem] font-bold uppercase text-[#268042] leading-[0.9]"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Coming Soon
          </p>
          <p className="mt-8 text-2xl md:text-4xl font-bold text-[#268042] break-keep">
            <Bi ko="2027 작가 라인업 준비 중" en="Our 2027 artist lineup is on its way" />
          </p>
          <p className="mt-3 text-sm md:text-base text-[#5a9e72] break-keep">
            <Bi ko="새로운 작가들과 함께 곧 찾아뵙겠습니다." en="We will be back soon with new artists." />
          </p>
        </div>
      </div>
    </div>
  );
}
