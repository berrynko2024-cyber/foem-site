/** 이용약관·개인정보처리방침 공용 레이아웃 */
export default function LegalPage({ title, effective, children }: { title: string; effective: string; children: React.ReactNode }) {
  return (
    <article lang="ko" className="max-w-3xl mx-auto px-6 pt-32 pb-24 text-sm text-[#1A1A1A] leading-relaxed break-keep [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-[#268042] [&_h2]:mt-10 [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_p]:mb-3 [&_table]:w-full [&_td]:border [&_td]:border-[#d4e8da] [&_td]:p-2 [&_td]:align-top [&_th]:border [&_th]:border-[#d4e8da] [&_th]:p-2 [&_th]:text-left [&_th]:bg-[#EEF5EF]">
      <h1 className="text-3xl md:text-4xl font-bold text-[#268042] mb-3" style={{ fontFamily: "var(--font-oswald)" }}>{title}</h1>
      <p className="text-xs text-[#767676] mb-8">시행일: {effective}</p>
      {children}
    </article>
  );
}
