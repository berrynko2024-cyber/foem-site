import type { Metadata } from "next";
import { artists as mockArtists } from "@/lib/mockData";
import { supabase, mapDbArtistToArtist } from "@/lib/supabase";
import { byArtistId } from "@/lib/artistOrder";
import { withLiveWorkCounts } from "@/lib/workCounts";
import ArtistsGrid from "@/components/ArtistsGrid";
import LineupComingSoon from "@/components/LineupComingSoon";
import { buildSeoMetadata, ARTISTS_SEO } from "@/lib/seo";
import Bi from "@/components/Bi";

// 공개 페이지는 ISR 캐시(최대 1시간) — 어드민·결제에서 데이터가 바뀌면 lib/revalidate.ts로 즉시 무효화
export const revalidate = 3600;

export const metadata: Metadata = buildSeoMetadata({ ...ARTISTS_SEO, path: "/artists" });

export default async function ArtistsPage() {
  const [{ data: dbArtists }, { data: dbWorks }] = await Promise.all([
    supabase.from("artists").select("*").order("id", { ascending: true }),
    supabase.from("artworks").select("artist_id, is_sold, not_for_sale"),
  ]);
  const mappedDbArtists = dbArtists ? dbArtists.map(mapDbArtistToArtist) : [];
  const works = (dbWorks ?? []).map((w) => ({ artistId: w.artist_id as string, isSold: !!w.is_sold, notForSale: !!w.not_for_sale }));
  const artists = withLiveWorkCounts([...(mappedDbArtists.length > 0 ? mappedDbArtists : mockArtists)].sort(byArtistId), works);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
      <div className="mb-10">
        <p className="text-xs tracking-[0.2em] uppercase text-[#9A9A9A] mb-4">FOEM</p>
        <h1
          className="text-6xl md:text-8xl font-bold uppercase text-[#1A1A1A] leading-[1.0]"
          style={{ fontFamily: "var(--font-oswald)" }}
        >
          Artists
        </h1>
        <p className="text-sm text-[#4A4A4A] leading-relaxed max-w-2xl mt-6">
          <Bi ko={ARTISTS_SEO.description} en={ARTISTS_SEO.introEn} />
        </p>
      </div>

      <LineupComingSoon>
        <ArtistsGrid artists={artists} />
      </LineupComingSoon>
    </div>
  );
}
