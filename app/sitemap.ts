import { MetadataRoute } from "next";
import {
  artists as mockArtists,
  artworks as mockArtworks,
  artFairs as mockArtFairs,
  exhibitions as mockExhibitions,
} from "@/lib/mockData";
import {
  supabase,
  mapDbArtistToArtist,
  mapDbArtworkToArtwork,
  mapDbArtFairToArtFair,
  mapDbExhibitionToExhibition, ARTWORK_PUBLIC_COLUMNS } from "@/lib/supabase";
import { artFairPath } from "@/lib/artFairStatus";
import { ART_FAIR_PROFILE } from "@/lib/artFairProfile";
import { artworkPath } from "@/lib/artworkPath";
import { exhibitionPath } from "@/lib/exhibitionPath";
import { INSIGHTS, insightPath } from "@/lib/insights";

const BASE = "https://www.foem.co.kr";

// 사이트맵은 기본적으로 빌드 시점에 고정된다. 어드민에서 작품을 추가해도 재배포 없이 1시간 안에 반영되도록 주기적으로 다시 만든다.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ data: dbArtists }, { data: dbArtworks }, { data: dbArtFairs }, { data: dbExhibitions }] =
    await Promise.all([
      supabase.from("artists").select("*"),
      supabase.from("artworks").select(ARTWORK_PUBLIC_COLUMNS),
      supabase.from("art_fairs").select("*"),
      supabase.from("exhibitions").select("*"),
    ]);

  const mappedDbArtFairs = dbArtFairs ? dbArtFairs.map(mapDbArtFairToArtFair) : [];
  const artFairs = mappedDbArtFairs.length > 0 ? mappedDbArtFairs : mockArtFairs;

  const mappedDbExhibitions = dbExhibitions ? dbExhibitions.map(mapDbExhibitionToExhibition) : [];
  const exhibitions = mappedDbExhibitions.length > 0 ? mappedDbExhibitions : mockExhibitions;

  const mappedDbArtists = dbArtists ? dbArtists.map(mapDbArtistToArtist) : [];
  const artists = mappedDbArtists.length > 0 ? mappedDbArtists : mockArtists;

  const mappedDbArtworks = dbArtworks ? dbArtworks.map(mapDbArtworkToArtwork) : [];
  const artworks = mappedDbArtworks.length > 0 ? mappedDbArtworks : mockArtworks;

  // lastModified는 넣지 않는다 — 실제 수정일이 DB에 없고, 매번 "지금"으로 보내면 구글이 이 값을 신뢰하지 않게 됨
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, priority: 1.0, changeFrequency: "weekly" },
    { url: `${BASE}/shop`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${BASE}/artists`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${BASE}/art-fair`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${BASE}/exhibitions`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${BASE}/video`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${BASE}/consulting`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${BASE}/insights`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${BASE}/about`, priority: 0.5, changeFrequency: "yearly" },
    { url: `${BASE}/join`, priority: 0.5, changeFrequency: "monthly" },
  ];

  const toAbsoluteUrl = (pathOrUrl?: string) => {
    if (!pathOrUrl) return undefined;
    if (pathOrUrl.startsWith("http")) return pathOrUrl;
    return `${BASE}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
  };

  // 이미지가 있는 작품은 로컬(/artworks/)이든 Supabase Storage든 모두 포함
  const artworkPages: MetadataRoute.Sitemap = artworks
    .filter((a) => a.images[0])
    .map((a) => {
      const img = toAbsoluteUrl(a.images[0]);
      return {
        url: `${BASE}${artworkPath(a)}`,
       
        priority: 0.8,
        changeFrequency: "monthly" as const,
        images: img ? [img] : undefined,
      };
    });

  const artistPages: MetadataRoute.Sitemap = artists.map((a) => {
    const photo = toAbsoluteUrl(a.photo);
    return {
      url: `${BASE}/artists/${a.slug}`,
     
      priority: 0.8,
      changeFrequency: "monthly" as const,
      images: photo ? [photo] : undefined,
    };
  });

  const artFairPages: MetadataRoute.Sitemap = artFairs.map((f) => {
    const photos = (f.slug && ART_FAIR_PROFILE[f.slug]?.photos) || [];
    const images = [f.coverImage, ...photos.map((p) => p.src)].map(toAbsoluteUrl).filter((x): x is string => !!x);
    return {
      url: `${BASE}${artFairPath(f)}`,
     
      priority: 0.6,
      changeFrequency: "monthly" as const,
      images: images.length > 0 ? images : undefined,
    };
  });

  const exhibitionPages: MetadataRoute.Sitemap = exhibitions.map((e) => {
    const cover = toAbsoluteUrl(e.coverImage);
    return {
      url: `${BASE}${exhibitionPath(e)}`,
     
      priority: 0.6,
      changeFrequency: "monthly" as const,
      images: cover ? [cover] : undefined,
    };
  });

  // 글은 실제 작성·수정일이 있으므로 lastModified를 넣는다
  const insightPages: MetadataRoute.Sitemap = INSIGHTS.map((x) => ({
    url: `${BASE}${insightPath(x)}`,
    lastModified: x.updated ?? x.date,
    priority: 0.8,
    changeFrequency: "monthly" as const,
    images: [x.cover, ...x.body.flatMap((b) => (b.type === "image" ? [b.image] : []))]
      .map((i) => toAbsoluteUrl(i.src))
      .filter((s): s is string => !!s),
  }));

  return [...staticPages, ...insightPages, ...artworkPages, ...artistPages, ...artFairPages, ...exhibitionPages];
}
