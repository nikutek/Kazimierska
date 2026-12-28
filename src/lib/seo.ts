import type { Metadata } from "next";
import type { Artwork, ArtworkType, PhotoChapter } from "../../types/database";
import { generateSlug } from "./slug";

export const SITE_URL = "https://www.kazimierska.com";
export const ARTIST_NAME = "Piotr Goławski";
export const ARTIST_ID = `${SITE_URL}/#artist`;

const DEFAULT_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Ceramic sculpture by Piotr Goławski",
};

export const ARTWORK_TYPE_LABEL: Record<ArtworkType, string> = {
  sculpture: "Sculpture",
  painting: "Painting",
  drawing: "Graphic",
};

/**
 * Builds the full metadata of a public page. Next.js replaces nested objects
 * such as `openGraph` instead of merging them, so every page sets all of them.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string } | null;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${ARTIST_NAME}`;
  const images = [image ?? DEFAULT_IMAGE];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: ARTIST_NAME,
      locale: "en_US",
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}

export function truncate(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:–—-]+$/, "")}…`;
}

// --- Artworks ---

export function artworkTitle(artwork: Artwork): string {
  return artwork.title?.trim() || "Untitled";
}

/** The id suffix keeps URLs unique (titles repeat) and stable after a rename. */
export function artworkPath(artwork: Artwork): string {
  const slug = generateSlug(artworkTitle(artwork)) || "artwork";
  return `/portfolio/${slug}-${artwork.id.slice(0, 8)}`;
}

/** Accepts the current `title-1a2b3c4d` form and the older full UUID links. */
export function findArtwork(artworks: Artwork[], param: string): Artwork | undefined {
  const shortId = param.match(/(?:^|-)([0-9a-f]{8})$/)?.[1];
  return artworks.find(
    (a) => a.id === param || (shortId !== undefined && a.id.startsWith(shortId)),
  );
}

/** Works still named after their image file ("Img 2823") stay out of search. */
export function hasRealTitle(artwork: Artwork): boolean {
  const title = artwork.title?.trim();
  return !!title && !/^(img|dsc|\d+)[\s_-]/i.test(title);
}

/** E.g. "ceramic – raku, 23×21×25 cm, 2021" */
function artworkFacts(artwork: Artwork): string {
  return [
    artwork.technique?.trim() || artwork.material?.trim(),
    artwork.dimensions?.trim(),
    artwork.year,
  ]
    .filter(Boolean)
    .join(", ");
}

export function artworkAlt(artwork: Artwork): string {
  return `${artworkTitle(artwork)} – ${ARTWORK_TYPE_LABEL[artwork.type].toLowerCase()} by ${ARTIST_NAME}`;
}

export function artworkMetadata(artwork: Artwork): Metadata {
  const label = ARTWORK_TYPE_LABEL[artwork.type];
  const title = artworkTitle(artwork);
  const facts = artworkFacts(artwork);
  const description = artwork.description?.trim()
    ? truncate(artwork.description)
    : truncate(`${title} – original ${label.toLowerCase()} by Polish artist ${ARTIST_NAME}${facts ? ` (${facts})` : ""}.`);

  return {
    ...pageMetadata({
      title: `${title} – ${label}${artwork.year ? `, ${artwork.year}` : ""}`,
      description,
      path: artworkPath(artwork),
      image: { url: artwork.image_url, alt: artworkAlt(artwork) },
    }),
    ...(!hasRealTitle(artwork) && { robots: { index: false, follow: true } }),
  };
}

export function artworkJsonLd(artwork: Artwork) {
  const url = `${SITE_URL}${artworkPath(artwork)}`;
  const material = artwork.material?.trim() || artwork.technique?.trim();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VisualArtwork",
        "@id": `${url}#artwork`,
        url,
        name: artworkTitle(artwork),
        artform: ARTWORK_TYPE_LABEL[artwork.type],
        image: artwork.image_url,
        creator: { "@type": "Person", "@id": ARTIST_ID, name: ARTIST_NAME, url: SITE_URL },
        description: artwork.description?.trim() || undefined,
        dateCreated: artwork.year ? String(artwork.year) : undefined,
        artMedium: material || undefined,
        size: artwork.dimensions?.trim() || undefined,
      },
      breadcrumbs([
        ["Portfolio", "/portfolio"],
        [artworkTitle(artwork), artworkPath(artwork)],
      ]),
    ],
  };
}

// --- Photo projects ---

/** Most chapters share one title, so the location leads to tell them apart. */
export function chapterName(chapter: PhotoChapter): string {
  const title = chapter.title.trim().replace(/\.$/, "");
  return chapter.location ? `${chapter.location} – ${title}` : title;
}

export function chapterJsonLd(chapter: PhotoChapter) {
  return {
    "@context": "https://schema.org",
    ...breadcrumbs([
      ["Photo Projects", "/photo-projects"],
      [chapterName(chapter), `/photo-projects/${chapter.slug}`],
    ]),
  };
}

function breadcrumbs(items: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

// --- Site-wide ---

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: ARTIST_NAME,
      alternateName: ["Piotr Golawski", "Kazimierska Oasis of Art"],
      inLanguage: "en",
      publisher: { "@id": ARTIST_ID },
    },
    {
      "@type": "Person",
      "@id": ARTIST_ID,
      name: ARTIST_NAME,
      alternateName: "Piotr Golawski",
      url: SITE_URL,
      jobTitle: "Sculptor and visual artist",
      nationality: { "@type": "Country", name: "Poland" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Academy of Fine Arts in Warsaw" },
      knowsAbout: ["Sculpture", "Raku ceramics", "Painting", "Drawing"],
      sameAs: [
        "https://www.instagram.com/golawski_goog",
        "https://pl.pinterest.com/piotr_golawski/",
        "https://artfacts.net/artist/piotr-golawski",
      ],
    },
  ],
};
