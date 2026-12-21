"use client";

import { useState } from "react";
import Bi from "@/components/Bi";
import { useLang } from "@/lib/lang";

/** variant="footer": 초록 바탕용 — 한 줄 밑선 안에 입력칸과 신청 버튼 */
export default function MailingListForm({ variant = "default" }: { variant?: "default" | "footer" }) {
  const footer = variant === "footer";
  const lang = useLang();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setError("");

    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    setLoading(false);

    if (!res.ok) {
      setError(lang === "en" ? "Something went wrong. Please try again." : "오류가 발생했습니다. 다시 시도해 주세요.");
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p
        role="status"
        className={`text-lg ${footer ? "text-[#F6F4EB]" : "text-[#268042] tracking-wide"}`}
      >
        <Bi ko="감사합니다. 곧 소식을 전해드리겠습니다." en="Thank you. We’ll be in touch." />
      </p>
    );
  }

  if (footer) {
    return (
      <div>
        <form onSubmit={handleSubmit} className="flex items-center border-b border-[#F6F4EB] focus-within:shadow-[0_1px_0_0_#F6F4EB]">
          <input
            type="email"
            required
            autoComplete="email"
            aria-label={lang === "en" ? "Your email address" : "이메일 주소"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={lang === "en" ? "Email" : "이메일"}
            className="flex-1 min-w-0 bg-transparent py-3 text-xl text-[#F6F4EB] placeholder:text-[#F6F4EB] outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="shrink-0 pl-6 pr-1 py-3 text-sm font-bold hover:opacity-70 active:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F4EB] disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-200"
          >
            {loading ? "..." : <Bi ko="구독하기" en="Subscribe" />}
          </button>
        </form>
        {error && <p role="alert" className="mt-3 text-sm font-semibold">{error}</p>}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={lang === "en" ? "Your email address" : "이메일 주소"}
          className="flex-1 bg-transparent border-b border-[#268042] pb-2 text-sm text-[#268042] placeholder:text-[#5a9e72] outline-none focus:border-[#1d6334] transition-colors duration-200"
        />
        <button
          type="submit"
          disabled={loading}
          className="text-[10px] tracking-[0.22em] uppercase text-[#F6F4EB] bg-[#268042] px-6 py-2.5
            hover:bg-[#1d6334] focus:outline-none focus:ring-2 focus:ring-[#268042] focus:ring-offset-2 focus:ring-offset-[#F6F4EB]
            active:scale-[0.98] transition-all duration-200 self-end sm:self-auto
            disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "..." : <Bi ko="구독하기" en="Subscribe" />}
        </button>
      </form>
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
