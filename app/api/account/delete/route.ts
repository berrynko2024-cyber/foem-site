import { NextResponse } from "next/server";
import { getMember } from "@/lib/supabaseServer";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

/** 회원 탈퇴 — 본인 확인 후 계정 삭제. profiles는 함께 삭제되고, 문의·주문 기록은 회원 연결만 끊긴다(거래 기록 보관 의무) */
export async function POST() {
  const user = await getMember();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { error } = await getSupabaseAdmin().auth.admin.deleteUser(user.id);
  if (error) return NextResponse.json({ error: "Failed" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
