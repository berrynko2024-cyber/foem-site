"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Bi from "@/components/Bi";
import { getSupabaseBrowser } from "@/lib/supabaseBrowser";
import { safeNext } from "@/lib/safeNext";

type Provider = "kakao" | "google";

function LoginButtons() {
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const failed = params.get("error") === "1";
  const [busy, setBusy] = useState<Provider | null>(null);
  const [error, setError] = useState(false);

  const signIn = async (provider: Provider) => {
    setBusy(provider);
    setError(false);
    const { error } = await getSupabaseBrowser().auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    if (error) {
      setBusy(null);
      setError(true);
    }
  };

  const base =
    "w-full flex items-center justify-center gap-3 py-4 text-sm font-medium rounded-[6px] transition-[transform,background-color] duration-200 hover:scale-[1.01] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EB] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100";

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => signIn("kakao")}
        disabled={busy !== null}
        className={`${base} bg-[#FEE500] text-[#191919] hover:bg-[#F5DC00] focus-visible:ring-[#191919]`}
      >
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24"><path fill="#191919" d="M12 3C6.48 3 2 6.5 2 10.8c0 2.78 1.86 5.22 4.66 6.6l-.95 3.48c-.08.3.26.54.52.37l4.15-2.74c.53.07 1.07.1 1.62.1 5.52 0 10-3.5 10-7.8S17.52 3 12 3z" /></svg>
        {busy === "kakao" ? <Bi ko="카카오로 이동 중…" en="Opening Kakao…" /> : <Bi ko="카카오로 시작하기" en="Continue with Kakao" />}
      </button>
      <button
        type="button"
        onClick={() => signIn("google")}
        disabled={busy !== null}
        className={`${base} bg-white text-[#1F1F1F] border border-[#d4e8da] hover:bg-[#FAFAF7] focus-visible:ring-[#268042]`}
      >
        <svg aria-hidden width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
        {busy === "google" ? <Bi ko="구글로 이동 중…" en="Opening Google…" /> : <Bi ko="구글로 시작하기" en="Continue with Google" />}
      </button>
      {(error || failed) && (
        <p role="alert" className="text-sm text-[#B3261E] pt-2">
          <Bi ko="로그인하지 못했습니다. 잠시 후 다시 시도해 주세요." en="Sign-in failed. Please try again shortly." />
        </p>
      )}
    </div>
  );
}

export default function LoginPage() {
  return (
    <section className="max-w-md mx-auto px-6 pt-32 pb-24">
      <p className="text-[10px] tracking-[0.25em] uppercase text-[#5a9e72] mb-4">Members</p>
      <h1 className="text-3xl md:text-4xl font-bold text-[#268042] mb-4 leading-tight" style={{ fontFamily: "var(--font-oswald)" }}>
        <Bi ko="FOEM 회원" en="FOEM Members" />
      </h1>
      <Bi
        as="p"
        className="text-sm text-[#4A4A4A] leading-relaxed mb-10 break-keep"
        ko="회원에게는 작품 가격을 공개합니다. 문의와 주문 내역도 한곳에서 확인할 수 있습니다."
        en="Members can see artwork prices and keep track of their inquiries and orders in one place."
      />
      <Suspense fallback={null}>
        <LoginButtons />
      </Suspense>
      <p className="mt-8 text-xs text-[#767676] leading-relaxed break-keep">
        <Bi
          ko="처음 로그인하면 이용약관과 개인정보 수집·이용 동의 후 가입이 완료됩니다."
          en="On your first sign-in, you'll be asked to agree to the terms and privacy policy."
        />{" "}
        <a href="/terms" className="underline underline-offset-2 hover:text-[#268042]"><Bi ko="이용약관" en="Terms" /></a> ·{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-[#268042]"><Bi ko="개인정보처리방침" en="Privacy" /></a>
      </p>
    </section>
  );
}
