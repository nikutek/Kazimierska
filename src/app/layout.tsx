import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import JsonLd from "@/components/JsonLd";
import { ARTIST_NAME, SITE_URL, siteJsonLd } from "@/lib/seo";

const serif = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Page-specific tags (canonical, Open Graph) come from pageMetadata() in each
// page: a canonical set here would be inherited by every page of the site.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: ARTIST_NAME,
    template: `%s | ${ARTIST_NAME}`,
  },
  robots: {
    // Allows large image previews in Google Search and Discover
    "max-image-preview": "large",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <JsonLd data={siteJsonLd} />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
