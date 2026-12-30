"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Bi from "@/components/Bi";
import { useMember } from "@/components/MemberProvider";
import { getSupabaseBrowser } from "@/lib/supabaseBrowser";

type Profile = { name: string; phone: string | null; marketing_agree: boolean };
type Inquiry = { id: string; artwork_id: string | null; artwork_title: string | null; artist_name: string | null; message: string | null; status: string | null; created_at: string };
type Order = { id: string; order_number: string; total_amount: number; currency: string; payment_status: string | null; created_at: string; items: { title?: string }[] | null };

const STATUS_KO: Record<string, string> = { new: "접수", responded: "답변 완료", paid: "결제 완료", cancelled: "취소", refunded: "환불" };
const date = (s: string) => new Date(s).toLocaleDateString("ko-KR");
const btn =
  "px-5 py-3 text-xs tracking-[0.15em] uppercase border border-[#d4e8da] text-[#268042] hover:border-[#268042] hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268042] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EB] disabled:opacity-50 disabled:cursor-not-allowed transition-[transform,border-color] duration-200";

function Section({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="border-t border-[#d4e8da] py-10">
      <h2 className="text-[11px] tracking-[0.2em] uppercase text-[#5a9e72] mb-6">{title}</h2>
      {children}
    </div>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const { user, profileDone, signOut } = useMember();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null);
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user === null) router.replace("/login?next=/account");
    if (!user) return;
    const supabase = getSupabaseBrowser();
    // 보안: DB가 "자기 행만" 돌려주도록 막혀 있음 (RLS). eq는 화면용 필터
    supabase.from("profiles").select("name, phone, marketing_agree").eq("id", user.id).maybeSingle().then(({ data }) => {
      if (!data) return router.replace("/account/welcome?next=/account");
      setProfile(data);
    });
    supabase.from("inquiries").select("id, artwork_id, artwork_title, artist_name, message, status, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).then(({ data }) => setInquiries(data ?? []));
    supabase.from("orders").select("id, order_number, total_amount, currency, payment_status, created_at, items").eq("user_id", user.id).order("created_at", { ascending: false }).then(({ data }) => setOrders(data ?? []));
  }, [user, router]);

  if (!user || !profileDone || !profile) return <section className="max-w-3xl mx-auto px-6 pt-32 pb-24" />;

  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const marketing = f.get("marketing") === "on";
    const update = {
      name: String(f.get("name") ?? "").trim() || profile.name,
      phone: String(f.get("phone") ?? "").trim() || null,
      marketing_agree: marketing,
      marketing_agreed_at: marketing && !profile.marketing_agree ? new Date().toISOString() : marketing ? undefined : null,
    };
    setBusy(true);
    const { error } = await getSupabaseBrowser().from("profiles").update(update).eq("id", user.id);
    setBusy(false);
    if (!error) {
      setProfile({ name: update.name, phone: update.phone, marketing_agree: marketing });
      setEditing(false);
    }
  };

  const logout = async () => {
    await signOut();
    router.replace("/");
  };

  const withdraw = async () => {
    setBusy(true);
    const res = await fetch("/api/account/delete", { method: "POST" });
    if (res.ok) {
      await signOut();
      router.replace("/?withdrawn=1");
    } else setBusy(false);
  };

  return (
    <section className="max-w-3xl mx-auto px-6 pt-32 pb-24">
      <p className="text-[10px] tracking-[0.25em] uppercase text-[#5a9e72] mb-4">My Account</p>
      <h1 className="text-3xl md:text-4xl font-bold text-[#268042] mb-2 leading-tight" style={{ fontFamily: "var(--font-oswald)" }}>
        {profile.name}
        <Bi ko="님" en="" />
      </h1>
      <p className="text-sm text-[#767676] mb-10">{user.email}</p>

      <Section title={<Bi ko="내 정보" en="Profile" />}>
        {editing ? (
          <form onSubmit={save} className="space-y-5 max-w-sm">
            <input name="name" defaultValue={profile.name} required aria-label="이름" className="w-full bg-transparent border-b border-[#d4e8da] py-2 text-sm focus:outline-none focus:border-[#268042]" />
            <input name="phone" defaultValue={profile.phone ?? ""} type="tel" aria-label="연락처" placeholder="연락처" className="w-full bg-transparent border-b border-[#d4e8da] py-2 text-sm focus:outline-none focus:border-[#268042]" />
            <label className="flex items-center gap-3 text-sm">
              <input type="checkbox" name="marketing" defaultChecked={profile.marketing_agree} className="h-4 w-4 accent-[#268042]" />
              <Bi ko="신작·전시 소식 이메일 받기" en="Email me news" />
            </label>
            <div className="flex gap-3">
              <button type="submit" disabled={busy} className={btn}><Bi ko="저장" en="Save" /></button>
              <button type="button" onClick={() => setEditing(false)} className={btn}><Bi ko="취소" en="Cancel" /></button>
            </div>
          </form>
        ) : (
          <div className="text-sm text-[#1A1A1A] space-y-2">
            <p><Bi ko="연락처" en="Phone" />: {profile.phone ?? "—"}</p>
            <p><Bi ko="소식 받기" en="News" />: {profile.marketing_agree ? <Bi ko="받음" en="On" /> : <Bi ko="안 받음" en="Off" />}</p>
            <button onClick={() => setEditing(true)} className={`${btn} mt-4`}><Bi ko="수정" en="Edit" /></button>
          </div>
        )}
      </Section>

      <Section title={<Bi ko="문의 내역" en="Inquiries" />}>
        {inquiries === null ? null : inquiries.length === 0 ? (
          <p className="text-sm text-[#767676]"><Bi ko="아직 문의 내역이 없습니다." en="No inquiries yet." /> <Link href="/shop" className="underline underline-offset-2 hover:text-[#268042]"><Bi ko="작품 보러 가기" en="Browse works" /></Link></p>
        ) : (
          <ul className="divide-y divide-[#d4e8da]">
            {inquiries.map((q) => (
              <li key={q.id} className="py-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="font-medium text-[#1A1A1A]">{q.artwork_title ?? "—"}{q.artist_name ? ` · ${q.artist_name}` : ""}</span>
                  <span className="text-[#5a9e72] shrink-0">{STATUS_KO[q.status ?? ""] ?? q.status ?? "접수"}</span>
                </div>
                <p className="text-[#767676] mt-1 line-clamp-2">{q.message}</p>
                <p className="text-xs text-[#9A9A9A] mt-1">{date(q.created_at)}</p>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title={<Bi ko="주문 내역" en="Orders" />}>
        {orders === null ? null : orders.length === 0 ? (
          <p className="text-sm text-[#767676]"><Bi ko="아직 주문 내역이 없습니다." en="No orders yet." /></p>
        ) : (
          <ul className="divide-y divide-[#d4e8da]">
            {orders.map((o) => (
              <li key={o.id} className="py-4 text-sm flex justify-between gap-4">
                <span>
                  <span className="font-medium text-[#1A1A1A]">{(o.items ?? []).map((i) => i.title).filter(Boolean).join(", ") || o.order_number}</span>
                  <span className="block text-xs text-[#9A9A9A] mt-1">{o.order_number} · {date(o.created_at)}</span>
                </span>
                <span className="text-right shrink-0">
                  {Number(o.total_amount).toLocaleString("ko-KR")} {o.currency}
                  <span className="block text-xs text-[#5a9e72]">{STATUS_KO[o.payment_status ?? ""] ?? o.payment_status}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <div className="border-t border-[#d4e8da] pt-10 flex flex-wrap gap-3 items-center">
        <button onClick={logout} className={btn}><Bi ko="로그아웃" en="Sign out" /></button>
        {confirmDelete ? (
          <>
            <span className="text-sm text-[#B3261E] break-keep"><Bi ko="탈퇴하면 계정과 내 정보가 삭제되고 되돌릴 수 없습니다." en="Your account and profile will be deleted permanently." /></span>
            <button onClick={withdraw} disabled={busy} className={`${btn} border-[#B3261E] text-[#B3261E] hover:border-[#B3261E]`}><Bi ko="탈퇴 확인" en="Confirm" /></button>
            <button onClick={() => setConfirmDelete(false)} className={btn}><Bi ko="취소" en="Cancel" /></button>
          </>
        ) : (
          <button onClick={() => setConfirmDelete(true)} className="text-xs text-[#9A9A9A] underline underline-offset-2 hover:text-[#B3261E] focus-visible:outline-2 focus-visible:outline-[#B3261E]">
            <Bi ko="회원 탈퇴" en="Delete account" />
          </button>
        )}
      </div>
    </section>
  );
}
