import type { ReactNode } from "react";

/**
 * 작가 라인업 "준비 중" 페이드 처리 (2026-12, 2027 라인업 준비 기간).
 * 켜고 끄기: true → 작가 목록을 흐리게 덮고 안내 문구 표시 / false → 원래대로.
 * 메인 "The artists" 섹션과 /artists 목록 페이지에만 적용 — 개별 작가 페이지(/artists/[slug])는 그대로 열림.
 */
export const ARTIST_LINEUP_PREPARING = true;

export default function LineupComingSoon({ children }: { children: ReactNode }) {
  if (!ARTIST_LINEUP_PREPARING) return <>{children}</>;

  return (
    <div className="relative">
      {/* 기존 작가 목록: 흐리게 + 아래로 갈수록 사라짐, 클릭·키보드 포커스 막음 */}
      <div
        inert
        aria-hidden="true"
        className="select-none pointer-events-none opacity-30 blur-[2px] [mask-image:linear-gradient(to_bottom,black_0%,black_35%,transparent_95%)]"
      >
        {children}
      </div>

      {/* 안내 문구 — 스크롤 중에도 화면 안에 머물도록 sticky */}
      <div className="absolute inset-0 flex justify-center">
        <div className="sticky top-[30vh] h-fit pt-16 md:pt-24 px-6 text-center">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#5a9e72] mb-4">
            2027 Artist Lineup
          </p>
          <p
            className="text-5xl md:text-7xl font-bold uppercase text-[#268042] leading-none"
            style={{ fontFamily: "var(--font-oswald)" }}
          >
            Coming Soon
          </p>
          <p className="mt-6 text-sm md:text-base text-[#268042] break-keep">
            내년 작가 라인업을 준비 중입니다.
          </p>
        </div>
      </div>
    </div>
  );
}
