"use client";

import { useState } from "react";
import Masonry from "react-masonry-css";
import { Artwork, ArtworkType } from "../../types/database";
import { artworkAlt, artworkPath, artworkTitle } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

export default function PortfolioGrid({ artworks: allArtworks }: { artworks: Artwork[] }) {
  const [filter, setFilter] = useState<ArtworkType | undefined>();

  const artworks = filter
    ? allArtworks.filter((artwork) => artwork.type === filter)
    : allArtworks;

  const filters: { value: ArtworkType | undefined; label: string }[] = [
    { value: undefined, label: "All" },
    { value: "sculpture", label: "Sculptures" },
    { value: "painting", label: "Paintings" },
    { value: "drawing", label: "Graphics" },
  ];

  const breakpointColumns = {
    default: 3,
    1024: 2,
    640: 1,
  };

  return (
    <main className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="font-serif text-5xl md:text-6xl mb-4">Portfolio</h1>
          <p className="text-gray-500 tracking-wide">
            {artworks.length} {artworks.length === 1 ? "artwork" : "artworks"}
          </p>
        </div>

        {/* Filters */}
        <div className="mb-16 max-w-md mx-auto md:max-w-none">
          <div className="md:hidden bg-gray-100 rounded-lg p-1">
            <div className="grid grid-cols-2 gap-1">
              {filters.map((f) => (
                <button
                  key={f.label}
                  onClick={() => setFilter(f.value)}
                  className={`py-3 px-4 rounded-md text-xs tracking-wider uppercase transition-all ${
                    filter === f.value
                      ? "bg-white shadow-sm font-medium"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex justify-center gap-6">
            {filters.map((f) => (
              <button
                key={f.label}
                onClick={() => setFilter(f.value)}
                className={`text-sm tracking-wider uppercase transition-opacity ${
                  filter === f.value
                    ? "opacity-100 font-medium"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry grid */}
        {artworks.length > 0 && (
          <Masonry
            breakpointCols={breakpointColumns}
            // The server renders 3 columns; on phones CSS alone turns them into
            // one, so the layout does not jump when Masonry starts up.
            className="flex flex-col sm:flex-row gap-8"
            columnClassName="contents sm:flex sm:flex-col gap-8"
          >
            {artworks.map((artwork, index) => (
              <Link
                key={artwork.id}
                href={artworkPath(artwork)}
                className="block group"
                style={{ order: index }}
              >
                <div className="relative overflow-hidden rounded-sm bg-gray-100">
                  <Image
                    src={artwork.image_url}
                    alt={artworkAlt(artwork)}
                    width={800}
                    height={1000}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading={index < 3 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    quality={75}
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzAwIiBoZWlnaHQ9IjQ3NSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiLz4="
                  />
                </div>

                <div className="mt-4 px-2">
                  <h2 className="font-serif text-xl mb-1">{artworkTitle(artwork)}</h2>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    {artwork.year && <span>{artwork.year}</span>}
                    {artwork.material && (
                      <>
                        <span>·</span>
                        <span>{artwork.material}</span>
                      </>
                    )}
                  </div>
                  {artwork.dimensions && (
                    <p className="text-sm text-gray-400 mt-1">
                      {artwork.dimensions}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </Masonry>
        )}

        {/* Empty state */}
        {artworks.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No artworks to display</p>
          </div>
        )}
      </div>
    </main>
  );
}
