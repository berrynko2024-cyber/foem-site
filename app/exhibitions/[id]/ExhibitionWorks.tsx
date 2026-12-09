import Image from "next/image";
import Link from "next/link";
import type { ExhibitionWorkGroup } from "@/lib/mockData";
import { FONT_HEADLINE } from "./fonts";

// 전시 출품작 목록 — 작가별 그룹, 작은 썸네일 + 캡션(제목/재료/크기/연도). 가격 없음.
export function ExhibitionWorks({ groups, title }: { groups: ExhibitionWorkGroup[]; title: string }) {
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    // 출품작 영역은 전체폭 흰 배경 띠 (페이지의 크림 배경과 구분)
    <section className="bg-white">
      <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
      <div className="flex items-baseline gap-4 mb-12">
        <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9A9A]">Works</p>
        <span className="text-[10px] tracking-[0.15em] text-[#9A9A9A]">{total}</span>
        <div className="flex-1 h-px bg-[#d4e8da]" />
      </div>

      <div className="space-y-16">
        {groups.map((g) => (
          <div key={g.artist}>
            <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              {/* globals.css가 h2에 Playfair를 걸어서, 한글 이름이 명조로 빠지지 않도록 폰트 스택을 직접 지정 */}
              <h2 className="flex items-baseline gap-3" style={{ fontFamily: FONT_HEADLINE }}>
                <span className="text-xl md:text-2xl font-bold uppercase text-[#268042] tracking-[-0.01em]">
                  {g.artist}
                </span>
                {g.artistKo && (
                  // Oswald 대문자 중심(0.405em)보다 Pretendard 한글 중심(0.357em)이 낮아서 0.05em 올려 시각 중심을 맞춤
                  <span className="relative -top-[0.05em] text-xl md:text-2xl font-bold text-[#268042] tracking-[-0.01em]">
                    {g.artistKo}
                  </span>
                )}
              </h2>
              {g.artistSlug && (
                <Link
                  href={`/artists/${g.artistSlug}`}
                  aria-label={`${g.artist}${g.artistKo ? ` (${g.artistKo})` : ""} 작가 페이지로 이동`}
                  className="inline-flex items-center gap-1.5 border border-[#268042] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#268042] hover:bg-[#268042] hover:text-[#F6F4EB] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268042] transition-[background-color,color,transform] duration-200"
                >
                  Artist Page <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>

            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-5 gap-y-8">
              {g.items.map((w, i) => (
                <li key={i}>
                  <div className="relative aspect-square mb-3">
                    {w.image ? (
                      <Image
                        src={w.image}
                        alt={`${w.title} — ${g.artist}${g.artistKo ? ` (${g.artistKo})` : ""}, ${title}`}
                        fill
                        className="object-contain"
                        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
                      />
                    ) : (
                      <div className="absolute inset-0 border border-dashed border-[#d4e8da]" aria-hidden="true" />
                    )}
                  </div>
                  <p className="text-[12px] leading-snug text-[#1A1A1A] font-medium" style={{ wordBreak: "keep-all" }}>
                    {w.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#8A8A8A]" style={{ wordBreak: "keep-all" }}>
                    {[w.medium, w.dimensions, w.year].filter(Boolean).join(", ")}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
