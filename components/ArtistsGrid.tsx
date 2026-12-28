"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { getBlurDataUrl } from "@/lib/blurUrl";
import { formatWorkCount, type ArtistWithCounts } from "@/lib/workCounts";
import Bi from "@/components/Bi";
import { artistLabelKo } from "@/lib/seo";
import { ARTIST_PROFILE } from "@/lib/artistProfile";

const MEDIUM_TABS = [
  { value: "all", label: "All" },
  { value: "photography", label: "Photography" },
  { value: "painting", label: "Painting" },
  { value: "sculpture", label: "Sculpture" },
  { value: "glass", label: "Glass" },
];

export default function ArtistsGrid({ artists }: { artists: ArtistWithCounts[] }) {
  const [activeMedium, setActiveMedium] = useState("all");

  const filtered = useMemo(
    () =>
      activeMedium === "all"
        ? artists
        : artists.filter((a) => a.medium === activeMedium),
    [artists, activeMedium]
  );

  return (
    <>
      {/* Medium filter tabs */}
      <div className="flex items-center gap-0 border-b border-[#E8E6E2] mb-8">
        {MEDIUM_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveMedium(tab.value)}
            className={`text-xs tracking-[0.15em] uppercase px-5 py-3 border-b-[1.5px] transition-all duration-200 focus:outline-none ${
              activeMedium === tab.value
                ? "border-[#1A1A1A] text-[#1A1A1A]"
                : "border-transparent text-[#9A9A9A] hover:text-[#4A4A4A]"
            }`}
          >
            {tab.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-[#9A9A9A] pb-3 pl-3 border-l border-[#E8E6E2]">
          {filtered.length} artist{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E8E6E2]">
        {filtered.map((artist) => (
          <Link
            key={artist.id}
            href={`/artists/${artist.slug}`}
            className="group bg-[#F5F3EF] overflow-hidden block"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#E8E6E2]">
              <Image
                src={artist.photo}
                alt={artist.name}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                placeholder="blur"
                blurDataURL={getBlurDataUrl(artist.photo)}
              />
            </div>
            <div className="p-6">
              <h2
                className="text-xl font-normal text-[#1A1A1A] mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {artist.name}
                {artistLabelKo(artist.slug) && (
                  <span lang="ko" className="ml-2 text-sm text-[#4A4A4A]" style={{ fontFamily: "var(--font-body)" }}>{artistLabelKo(artist.slug)}</span>
                )}
              </h2>
              <p className="text-sm text-[#4A4A4A] leading-relaxed line-clamp-2 mb-3">
                <Bi ko={ARTIST_PROFILE[artist.slug]?.introKo ?? artist.bio_ko} en={ARTIST_PROFILE[artist.slug]?.introEn ?? artist.bio} />
              </p>
              <p className="text-[11px] tracking-[0.15em] uppercase text-[#9A9A9A]">
                {formatWorkCount(artist.artworkCount, artist.availableCount)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
