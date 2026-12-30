/** 개인정보처리방침(·이용약관) 공용 레이아웃 — 흰 바탕, 다른 페이지와 같은 제목 모양 */
export default function LegalPage({ eyebrow, title, effective, children }: { eyebrow: string; title: string; effective: string; children: React.ReactNode }) {
  return (
    <div className="bg-white -mb-24">{/* 푸터 위 mt-24 크림 띠를 흰색으로 덮음 */}
      <article
        lang="ko"
        className="max-w-3xl mx-auto px-6 pt-16 pb-32 md:pt-24 md:pb-40 text-[15px] text-[#1A1A1A] leading-[1.8] break-keep [&_h2]:text-lg [&_h2]:[font-family:var(--font-body)]! [&_h2]:font-semibold [&_h2]:mt-14 [&_h2]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ul]:marker:text-[#BDBDBD] [&_p]:mb-3 [&_table]:w-full [&_table]:my-4 [&_table]:text-sm [&_td]:border-b [&_td]:border-[#EBEBEB] [&_td]:py-3 [&_td]:pr-4 [&_td]:align-top [&_th]:border-b [&_th]:border-[#1A1A1A] [&_th]:py-3 [&_th]:pr-4 [&_th]:text-left [&_th]:font-semibold"
      >
        <p className="text-xs tracking-[0.2em] uppercase text-[#9A9A9A] mb-4">{eyebrow}</p>
        <h1 className="text-4xl md:text-6xl font-bold text-black leading-[1.1]" style={{ fontFamily: "var(--font-oswald)" }}>{title}</h1>
        <p className="mt-4 mb-12 text-sm text-[#9A9A9A]">시행일: {effective}</p>
        {children}
      </article>
    </div>
  );
}
