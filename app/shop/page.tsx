import { Metadata } from "next";
import { artworks, type Artwork } from "@/lib/mockData";
import { supabase, mapDbArtworkToArtwork, ARTWORK_PUBLIC_COLUMNS } from "@/lib/supabase";
import { shopWorks } from "@/lib/shopWorks";
import ShopClient from "./ShopClient";
import { buildSeoMetadata, SHOP_SEO } from "@/lib/seo";

// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

export const metadata: Metadata = buildSeoMetadata({ ...SHOP_SEO, path: "/shop" });

export default async function ShopPage() {
  const { data, error } = await supabase
    .from("artworks")
    .select(ARTWORK_PUBLIC_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch artworks from Supabase for shop:", error);
  }

  const initialArtworks =
    data && data.length > 0
      ? (data.map(mapDbArtworkToArtwork) as Artwork[])
      : artworks;

  return <ShopClient initialArtworks={shopWorks(initialArtworks === artworks ? [] : initialArtworks)} />;
}
