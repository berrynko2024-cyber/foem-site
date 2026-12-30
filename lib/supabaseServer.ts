import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

/**
 * 회원 로그인 상태를 읽는 서버용 Supabase 클라이언트 (공개 키 + 회원 쿠키).
 * 라우트 핸들러·서버 액션에서만 사용. 공개 페이지(ISR)에서 쓰면 캐시가 깨지므로 쓰지 말 것.
 */
export async function getSupabaseServer() {
  const cookieStore = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // 서버 컴포넌트에서는 쿠키를 쓸 수 없음 — 무시 (proxy가 세션을 갱신함)
        }
      },
    },
  });
}

/** 로그인한 회원 (없으면 null). getUser()는 Supabase 서버에 토큰을 검증받는다. */
export async function getMember() {
  const supabase = await getSupabaseServer();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}
