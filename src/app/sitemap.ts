import type { MetadataRoute } from "next";
import { getAllPhotos, getArtworks, getPhotoChapters } from "@/lib/queries";
import { SITE_URL, artworkPath, hasRealTitle } from "@/lib/seo";

export const revalidate = 3600;

// Image URLs are written into the XML as they are, so "&" has to be escaped
const xml = (url: string) => url.replace(/&(?!amp;)/g, "&amp;");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [artworks, chapters, photos] = await Promise.all([
    getArtworks(),
    getPhotoChapters(),
    getAllPhotos(),
  ]);

  return [
    ...["", "/portfolio", "/about", "/photo-projects", "/kazimierska-oasis", "/contact"].map(
      (path) => ({ url: `${SITE_URL}${path}` }),
    ),
    ...artworks.filter(hasRealTitle).map((artwork) => ({
      url: `${SITE_URL}${artworkPath(artwork)}`,
      // The database returns UTC without an offset, which sitemaps do not allow
      lastModified: artwork.updated_at.replace(/(Z|[+-]\d\d:?\d\d)?$/, (tz) => tz || "Z"),
      images: [xml(artwork.image_url)],
    })),
    ...chapters.map((chapter) => ({
      url: `${SITE_URL}/photo-projects/${chapter.slug}`,
      images: photos
        .filter((photo) => photo.chapter_id === chapter.id)
        .map((photo) => xml(photo.image_url)),
    })),
  ];
}
