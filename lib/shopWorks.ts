import { artworks as mockArtworks, type Artwork } from "@/lib/mockData";

/** 샵 목록에 올릴 작품인지 — 미판매(정회윤) 작품만 뺀다. 샵 목록에는 가격을 표시하지 않음 (2026-12-23) */
export function isInShop(work: Pick<Artwork, "notForSale">) {
  return !work.notForSale;
}

/**
 * DB에 작품이 하나도 없는 작가(아직 DB 등록 전인 새 작가)의 작품은 mockData에서 채워 넣는다.
 * DB에 등록되면 그 작가는 DB 작품만 쓰므로 중복되지 않는다.
 */
export function shopWorks(dbWorks: Artwork[]): Artwork[] {
  if (dbWorks.length === 0) return mockArtworks.filter(isInShop);
  const dbArtistIds = new Set(dbWorks.map((w) => w.artistId));
  const newArtistWorks = mockArtworks.filter((w) => !dbArtistIds.has(w.artistId)).reverse();
  return [...newArtistWorks, ...dbWorks].filter(isInShop);
}
