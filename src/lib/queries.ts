import { supabase } from "./supabase";
import { Artwork, PhotoChapter, Photo } from "../../types/database";

// These throw on failure on purpose: Next.js then keeps serving the last good
// version of a page instead of caching an empty one.

export async function getArtworks(): Promise<Artwork[]> {
  const { data, error } = await supabase
    .from("artworks")
    .select("*")
    .eq("is_published", true)
    .order("order_index", { ascending: true });

  if (error) throw new Error(`Error fetching artworks: ${error.message}`);

  return data || [];
}

export async function getPhotoChapters(): Promise<PhotoChapter[]> {
  const { data, error } = await supabase
    .from("photo_chapters")
    .select("*")
    .eq("is_published", true)
    .order("shot_date", { ascending: false });

  if (error) throw new Error(`Error fetching photo chapters: ${error.message}`);

  return data || [];
}

export async function getPhotoChapterBySlug(slug: string): Promise<PhotoChapter | null> {
  const { data, error } = await supabase
    .from("photo_chapters")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) throw new Error(`Error fetching photo chapter: ${error.message}`);
  return data;
}

export async function getChapterPhotos(chapterId: string): Promise<Photo[]> {
  const { data, error } = await supabase
    .from("photos")
    .select("*")
    .eq("chapter_id", chapterId)
    .eq("is_published", true)
    .order("created_at", { ascending: true });

  if (error) throw new Error(`Error fetching photos: ${error.message}`);

  return data || [];
}

export async function getAllPhotos(): Promise<Pick<Photo, "chapter_id" | "image_url">[]> {
  const { data, error } = await supabase
    .from("photos")
    .select("chapter_id, image_url")
    .eq("is_published", true)
    .order("created_at", { ascending: true });

  if (error) throw new Error(`Error fetching photos: ${error.message}`);

  return data || [];
}
