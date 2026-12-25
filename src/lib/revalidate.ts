import { revalidatePath } from "next/cache";

/** Refreshes all cached public pages and the sitemap after an admin change. */
export function revalidatePublicPages() {
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
}
