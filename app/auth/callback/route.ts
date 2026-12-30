import { NextResponse } from "next/server";
import { getSupabaseServer } from "@/lib/supabaseServer";
import { safeNext } from "@/lib/safeNext";

/** 카카오·구글 로그인 후 돌아오는 곳 — 로그인 코드를 세션으로 바꾸고, 첫 가입이면 동의 화면으로 보낸다 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = safeNext(url.searchParams.get("next"));

  if (!code) return NextResponse.redirect(new URL("/login?error=1", url.origin));

  const supabase = await getSupabaseServer();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) return NextResponse.redirect(new URL("/login?error=1", url.origin));

  const { data: profile } = await supabase.from("profiles").select("agreed_terms_at").eq("id", data.user.id).maybeSingle();
  if (!profile?.agreed_terms_at) {
    return NextResponse.redirect(new URL(`/account/welcome?next=${encodeURIComponent(next)}`, url.origin));
  }
  return NextResponse.redirect(new URL(next, url.origin));
}
