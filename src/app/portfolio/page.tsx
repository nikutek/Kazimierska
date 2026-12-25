import PortfolioGrid from "@/components/PortfolioGrid";
import { getArtworks } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Portfolio – Sculptures, Paintings & Graphics",
  description:
    "Portfolio of Polish artist Piotr Goławski: original raku ceramic sculptures, oil paintings and graphics, with dimensions, materials and descriptions.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  return <PortfolioGrid artworks={await getArtworks()} />;
}
