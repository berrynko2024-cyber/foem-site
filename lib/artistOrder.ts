/**
 * 작가 id("a1", "a10")를 숫자로 비교해 등록 순서대로 정렬한다.
 * DB의 order("id")는 글자 비교라 a10~a13이 a1 바로 뒤에 끼어들었음 (2026-12-23)
 */
export function byArtistId<T extends { id: string }>(a: T, b: T) {
  const n = (id: string) => Number(id.replace(/\D/g, "")) || 0;
  return n(a.id) - n(b.id);
}
