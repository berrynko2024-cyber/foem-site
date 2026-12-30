/** 로그인 후 돌아갈 주소 — 사이트 안의 경로만 허용 (다른 사이트로 보내는 공격 방지) */
export function safeNext(next: string | null | undefined, fallback = "/account") {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
