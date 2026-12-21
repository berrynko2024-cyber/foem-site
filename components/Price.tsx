import type { Artwork } from "@/lib/mockData";
import Bi from "@/components/Bi";

/** price_display에 이 값을 넣으면 가격 자리를 비운다 (문의 양식은 그대로) */
export const PRICE_HIDDEN = "비공개";

/** 작품 가격 표시 — "문의"/원화 표기를 언어에 맞게 */
export default function Price({ work }: { work: Pick<Artwork, "price" | "priceDisplay" | "notForSale"> }) {
  if (work.notForSale || work.priceDisplay === PRICE_HIDDEN) return null;
  if (work.priceDisplay && work.priceDisplay !== "문의") return <>{work.priceDisplay}</>;
  if (work.priceDisplay === "문의" || !(work.price > 0)) return <Bi ko="문의" en="On request" />;
  const amount = work.price.toLocaleString("ko-KR");
  return <Bi ko={`${amount}원`} en={`₩${amount}`} />;
}
