import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import PhotoGallery from "@/components/PhotoGallery";
import { getChapterPhotos, getPhotoChapterBySlug, getPhotoChapters } from "@/lib/queries";
import { chapterJsonLd, chapterName, pageMetadata, truncate } from "@/lib/seo";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const chapters = await getPhotoChapters();
  return chapters.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const chapter = await getPhotoChapterBySlug((await params).slug);
  if (!chapter) return {};

  const name = chapterName(chapter);
  return pageMetadata({
    title: name,
    description: chapter.description?.trim()
      ? truncate(chapter.description)
      : `${name}. Photo project by sculptor Piotr Goławski, ${formatDate(chapter.shot_date)}.`,
    path: `/photo-projects/${chapter.slug}`,
    image: chapter.cover_image_url ? { url: chapter.cover_image_url, alt: name } : null,
  });
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

export default async function ChapterPage({ params }: Props) {
  const chapter = await getPhotoChapterBySlug((await params).slug);
  if (!chapter) notFound();

  const photos = await getChapterPhotos(chapter.id);

  return (
    <main className="min-h-screen bg-white pt-32 pb-20">
      <JsonLd data={chapterJsonLd(chapter)} />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Back */}
        <Link
          href="/photo-projects"
          className="inline-flex items-center gap-2 mb-12 text-sm tracking-wider uppercase opacity-60 hover:opacity-100 transition-opacity group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Photo Projects
        </Link>

        {/* Header */}
        <div className="mb-16">
          {chapter.location ? (
            <>
              <h1 className="font-serif text-5xl md:text-6xl mb-2 uppercase tracking-wide leading-tight">
                {chapter.location}
              </h1>
              <p className="text-lg text-gray-600">{chapter.title}</p>
            </>
          ) : (
            <h1 className="font-serif text-5xl md:text-6xl mb-2">{chapter.title}</h1>
          )}
          <p className="mt-2 text-sm text-gray-400">
            {formatDate(chapter.shot_date)} · {photos.length} {photos.length === 1 ? "photo" : "photos"}
          </p>
          {chapter.description && (
            <p className="mt-6 text-gray-600 leading-relaxed max-w-2xl">
              {chapter.description}
            </p>
          )}
        </div>

        {/* Photo grid — 2 columns */}
        {photos.length > 0 ? (
          <PhotoGallery photos={photos} name={chapterName(chapter)} />
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400">No photos in this chapter yet.</p>
          </div>
        )}
      </div>
    </main>
  );
}
