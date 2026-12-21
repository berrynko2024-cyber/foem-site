"use client";

import { setLang, useLang, type Lang } from "@/lib/lang";

const OPTIONS: { value: Lang; label: string; name: string }[] = [
  { value: "ko", label: "KR", name: "한국어로 보기" },
  { value: "en", label: "EN", name: "View in English" },
];

export default function LangToggle({ className = "text-[#1a5c30]" }: { className?: string }) {
  const lang = useLang();
  return (
    <div role="group" aria-label="Language" className={`flex items-center text-[12px] tracking-[0.12em] ${className}`}>
      {OPTIONS.map(({ value, label, name }, i) => (
        <span key={value} className="flex items-center">
          {i > 0 && <span aria-hidden="true" className="opacity-40">/</span>}
          <button
            type="button"
            onClick={() => setLang(value)}
            aria-label={name}
            aria-pressed={lang === value}
            className={`px-1.5 py-2 transition-opacity duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-current active:opacity-60 ${
              lang === value ? "font-bold" : "opacity-50 hover:opacity-100"
            }`}
          >
            {label}
          </button>
        </span>
      ))}
    </div>
  );
}
