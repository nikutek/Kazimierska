import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center py-20">
        <h1 className="font-serif text-4xl md:text-5xl mb-8">Page not found</h1>
        <Link
          href="/portfolio"
          className="text-sm tracking-wider uppercase opacity-60 hover:opacity-100 transition-opacity"
        >
          View portfolio
        </Link>
      </div>
    </main>
  );
}
