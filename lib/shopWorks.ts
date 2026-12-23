import type { Artwork } from "@/lib/mockData";
import { PRICE_HIDDEN } from "@/components/Price";

/** 샵 목록에 올릴 작품인지 — 미판매(정회윤)와 가격 비공개(정정훈) 작품은 뺀다 */
export function isInShop(work: Pick<Artwork, "notForSale" | "priceDisplay">) {
  return !work.notForSale && work.priceDisplay !== PRICE_HIDDEN;
}
