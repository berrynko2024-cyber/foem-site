"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Bi from "@/components/Bi";
import { useMember } from "@/components/MemberProvider";
import { getSupabaseBrowser } from "@/lib/supabaseBrowser";
import { safeNext } from "@/lib/safeNext";

const inputClass =
  "w-full bg-transparent border-b border-[#d4e8da] py-3 text-sm text-[#1A1A1A] placeholder:text-[#9A9A9A] focus:outline-none focus:border-[#268042] transition-colors duration-200";

function Check({ name, checked, onChange, children }: { name: string; checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <label className="flex items-start gap-3 text-sm text-[#1A1A1A] cursor-pointer break-keep">
      <input type="checkbox" name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#268042] focus-visible:outline-2 focus-visible:outline-[#268042]" />
      <span>{children}</span>
    </label>
  );
}

function WelcomeForm() {
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const { user, refreshProfile } = useMember();
  const [typedName, setName] = useState<string | null>(null);
  // 처음에는 카카오·구글 계정의 이름을 채워 둔다
  const name = typedName ?? (user?.user_metadata?.full_name ?? user?.user_metadata?.name ?? "");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState(false);
  const [terms, setTerms] = useState(false);
  const [privacy, setPrivacy] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (user === null) router.replace("/login");
  }, [user, router]);

  const allRequired = age && terms && privacy;
  const setAll = (v: boolean) => {
    setAge(v);
    setTerms(v);
    setPrivacy(v);
    setMarketing(v);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !allRequired || !name.trim()) return;
    setSaving(true);
    setError(false);
    const now = new Date().toISOString();
    const { error } = await getSupabaseBrowser().from("profiles").upsert({
      id: user.id,
      name: name.trim(),
      phone: phone.trim() || null,
      is_over_14: true,
      agreed_terms_at: now,
      agreed_privacy_at: now,
      marketing_agree: marketing,
      marketing_agreed_at: marketing ? now : null,
    });
    if (error) {
      setSaving(false);
      setError(true);
      return;
    }
    await refreshProfile();
    router.replace(next);
  };

  if (!user) return null;

  return (
    <form onSubmit={submit} className="space-y-10">
      <div className="space-y-6">
        <label className="block">
          <span className="text-[11px] tracking-[0.15em] uppercase text-[#5a9e72]"><Bi ko="이름 (필수)" en="Name (required)" /></span>
          <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        </label>
        <label className="block">
          <span className="text-[11px] tracking-[0.15em] uppercase text-[#5a9e72]"><Bi ko="연락처 (선택)" en="Phone (optional)" /></span>
          <input className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" autoComplete="tel" />
        </label>
        <p className="text-xs text-[#767676]">
          <Bi ko="로그인 이메일" en="Sign-in email" />: {user.email ?? "—"}
        </p>
      </div>

      <div className="space-y-4 border-t border-[#d4e8da] pt-8">
        <Check name="all" checked={allRequired && marketing} onChange={setAll}>
          <strong><Bi ko="전체 동의" en="Agree to all" /></strong>
        </Check>
        <div className="space-y-3 pl-7">
          <Check name="age" checked={age} onChange={setAge}><Bi ko="[필수] 만 14세 이상입니다" en="[Required] I am 14 or older" /></Check>
          <Check name="terms" checked={terms} onChange={setTerms}>
            <Bi ko="[필수] 이용약관에 동의합니다" en="[Required] I agree to the Terms" />{" "}
            <a href="/terms" target="_blank" className="underline underline-offset-2 text-[#767676] hover:text-[#268042]"><Bi ko="보기" en="View" /></a>
          </Check>
          <Check name="privacy" checked={privacy} onChange={setPrivacy}>
            <Bi ko="[필수] 개인정보 수집·이용에 동의합니다" en="[Required] I agree to the collection and use of personal data" />{" "}
            <a href="/privacy" target="_blank" className="underline underline-offset-2 text-[#767676] hover:text-[#268042]"><Bi ko="보기" en="View" /></a>
          </Check>
          <Check name="marketing" checked={marketing} onChange={setMarketing}>
            <Bi ko="[선택] 신작·전시·아트페어 소식을 이메일로 받겠습니다" en="[Optional] Email me about new works, exhibitions and art fairs" />
          </Check>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm text-[#B3261E]">
          <Bi ko="저장하지 못했습니다. 다시 시도해 주세요." en="Couldn't save. Please try again." />
        </p>
      )}

      <button
        type="submit"
        disabled={!allRequired || !name.trim() || saving}
        className="w-full py-4 text-xs tracking-[0.15em] uppercase font-medium bg-[#268042] text-[#F6F4EB] hover:bg-[#1E6835] hover:scale-[1.01] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268042] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EB] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-[transform,background-color] duration-200"
      >
        {saving ? <Bi ko="저장 중…" en="Saving…" /> : <Bi ko="가입 완료" en="Finish sign-up" />}
      </button>
    </form>
  );
}

export default function WelcomePage() {
  return (
    <section className="max-w-md mx-auto px-6 pt-32 pb-24">
      <p className="text-[10px] tracking-[0.25em] uppercase text-[#5a9e72] mb-4">Welcome</p>
      <h1 className="text-3xl md:text-4xl font-bold text-[#268042] mb-4 leading-tight" style={{ fontFamily: "var(--font-oswald)" }}>
        <Bi ko="가입을 마무리해 주세요" en="Finish signing up" />
      </h1>
      <Bi as="p" className="text-sm text-[#4A4A4A] leading-relaxed mb-10 break-keep" ko="동의를 마치면 작품 가격을 바로 볼 수 있습니다." en="Once you agree, you can see artwork prices right away." />
      <Suspense fallback={null}>
        <WelcomeForm />
      </Suspense>
    </section>
  );
}
