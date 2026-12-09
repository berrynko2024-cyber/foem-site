import type { Exhibition } from "./mockData";

/** 전시 상세 경로. slug가 있으면 /exhibitions/until-now-from-here-2026, 없으면 예전 /exhibitions/e12 */
export function exhibitionPath(ex: Pick<Exhibition, "id" | "slug">): string {
  return `/exhibitions/${ex.slug ?? ex.id}`;
}
