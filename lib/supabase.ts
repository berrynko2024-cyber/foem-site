import { createClient } from "@supabase/supabase-js";
import { type Artwork, type Artist, type Exhibition, type ArtFair } from "./mockData";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * 공개(비회원) 조회에 쓰는 작품 열 — 가격(price, price_display)은 빠져 있다 (2026-12-30 회원 전용 가격).
 * DB에서도 공개 키(anon)는 가격 열을 읽을 수 없게 막혀 있으므로, 공개 페이지에서 artworks를 select("*")로 읽으면 오류가 난다.
 * 가격은 로그인한 회원의 브라우저가 components/MemberPrice로 직접 읽는다.
 */
export const ARTWORK_PUBLIC_COLUMNS =
  "id, slug, title, title_ko, description, description_ko, currency, category, images, artist_id, artist_name, stock, is_sold, year, medium, dimensions, orientation, emotions, artist_statement, created_at, series, fill_frame, not_for_sale";

// DB 행 타입 — supabase/schema.sql의 컬럼 정의와 1:1로 맞출 것 (컬럼 추가 시 여기도 같이 추가)
type DbArtworkRow = {
  id: string;
  slug: string | null;
  title: string;
  title_ko: string | null;
  description: string | null;
  description_ko: string | null;
  price?: number | string; // NUMERIC은 문자열로 올 수 있음. 공개 조회(비회원)에는 없음
  currency: Artwork["currency"] | null;
  category: Artwork["category"];
  images: string[] | null;
  artist_id: string;
  artist_name: string;
  stock: number | null;
  is_sold: boolean | null;
  year: number;
  medium: string | null;
  dimensions: string | null;
  orientation: Artwork["orientation"] | null;
  price_display?: string | null; // 공개 조회(비회원)에는 없음
  not_for_sale?: boolean | null; // DB 컬럼은 아직 없음 (schema.sql 참고)
  emotions: string[] | null;
  artist_statement: string | null;
  fill_frame: boolean | null;
  series: string | null;
};

type DbArtistRow = {
  id: string;
  slug: string;
  name: string;
  name_ko: string | null;
  bio: string;
  bio_ko: string;
  photo: string;
  photo_filter: string | null;
  instagram: string | null;
  youtube: string | null;
  statement: string | null;
  statement_ko: string | null;
  artwork_count: number | null;
  works_grid: Artist["worksGrid"] | null;
  works_layout: Artist["worksLayout"] | null;
  medium: string | null;
};

type DbExhibitionRow = {
  id: string;
  title: string;
  title_en: string | null;
  subtitle_ko: string | null;
  slug: string | null;
  artists: string[] | null;
  venue: string | null;
  location: string;
  start_date: string;
  end_date: string;
  status: Exhibition["status"];
  cover_image: string;
  hero_image: string | null;
  description: string | null;
  description_ko: string | null;
  video_url: string | null;
  orientation: Exhibition["orientation"] | null;
  photos: Exhibition["photos"] | null;
  works: Exhibition["works"] | null;
};

type DbArtFairRow = {
  id: string;
  slug: string | null;
  name: string;
  venue: string;
  location: string;
  booth_number: string | null;
  artists: string[] | null;
  preview_date: string | null;
  start_date: string;
  end_date: string;
  status: ArtFair["status"];
  cover_image: string;
  banner_image: string | null;
  description: string | null;
  artwork_ids: string[] | null;
};

// Database snake_case 필드를 프론트엔드 camelCase Artwork 타입으로 변환하는 매핑 헬퍼
export function mapDbArtworkToArtwork(dbArt: DbArtworkRow | null): Artwork {
  if (!dbArt) return {} as Artwork;
  return {
    id: dbArt.id,
    slug: dbArt.slug || undefined,
    title: dbArt.title,
    title_ko: dbArt.title_ko || "",
    description: dbArt.description || "",
    description_ko: dbArt.description_ko || "",
    price: Number(dbArt.price) || 0,
    currency: dbArt.currency || "KRW",
    category: dbArt.category,
    images: dbArt.images || [],
    artistId: dbArt.artist_id,
    artistName: dbArt.artist_name,
    stock: dbArt.stock ?? 1,
    isSold: dbArt.is_sold ?? false,
    year: dbArt.year,
    medium: dbArt.medium || undefined,
    dimensions: dbArt.dimensions || undefined,
    orientation: dbArt.orientation || "portrait",
    priceDisplay: dbArt.price_display || undefined,
    notForSale: dbArt.not_for_sale ?? undefined,
    emotions: dbArt.emotions || [],
    artistStatement: dbArt.artist_statement || undefined,
    fillFrame: dbArt.fill_frame ?? undefined,
    series: dbArt.series || undefined,
  };
}

export function mapDbArtistToArtist(dbArtist: DbArtistRow): Artist {
  return {
    id: dbArtist.id,
    slug: dbArtist.slug,
    name: dbArtist.name,
    name_ko: dbArtist.name_ko || undefined,
    bio: dbArtist.bio,
    bio_ko: dbArtist.bio_ko,
    photo: dbArtist.photo,
    photoFilter: dbArtist.photo_filter || undefined,
    instagram: dbArtist.instagram || undefined,
    youtube: dbArtist.youtube || undefined,
    statement: dbArtist.statement || undefined,
    statement_ko: dbArtist.statement_ko || undefined,
    artworkCount: dbArtist.artwork_count ?? 0,
    worksGrid: dbArtist.works_grid || undefined,
    worksLayout: dbArtist.works_layout || undefined,
    medium: dbArtist.medium || undefined,
  };
}

export function mapDbExhibitionToExhibition(dbEx: DbExhibitionRow): Exhibition {
  return {
    id: dbEx.id,
    slug: dbEx.slug || undefined,
    title: dbEx.title,
    titleEn: dbEx.title_en || undefined,
    subtitleKo: dbEx.subtitle_ko || undefined,
    artists: dbEx.artists || [],
    venue: dbEx.venue || undefined,
    location: dbEx.location,
    startDate: dbEx.start_date,
    endDate: dbEx.end_date,
    status: dbEx.status,
    coverImage: dbEx.cover_image,
    heroImage: dbEx.hero_image || undefined,
    description: dbEx.description || undefined,
    descriptionKo: dbEx.description_ko || undefined,
    videoUrl: dbEx.video_url || undefined,
    orientation: dbEx.orientation || undefined,
    photos: dbEx.photos && dbEx.photos.length > 0 ? dbEx.photos : undefined,
    works: dbEx.works && dbEx.works.length > 0 ? dbEx.works : undefined,
  };
}

export function mapDbArtFairToArtFair(dbFair: DbArtFairRow): ArtFair {
  return {
    id: dbFair.id,
    slug: dbFair.slug || undefined,
    name: dbFair.name,
    venue: dbFair.venue,
    location: dbFair.location,
    boothNumber: dbFair.booth_number || undefined,
    artists: dbFair.artists || [],
    previewDate: dbFair.preview_date || undefined,
    startDate: dbFair.start_date,
    endDate: dbFair.end_date,
    status: dbFair.status,
    coverImage: dbFair.cover_image,
    bannerImage: dbFair.banner_image || undefined,
    description: dbFair.description || undefined,
    artworkIds: dbFair.artwork_ids || undefined,
  };
}
