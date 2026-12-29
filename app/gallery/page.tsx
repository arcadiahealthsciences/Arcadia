import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GalleryShowcase from "@/components/GalleryShowcase";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the visual archive of Arcadia Castle across Healthcare, Education, Living & Hospitality, and Lifestyle & Craft.",
};

export default function GalleryPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200/80 bg-[#fafaf8] py-14 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 text-xs text-[#767d89]">
            <Link href="/" className="transition-colors hover:text-[#121417]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#121417]">Gallery</span>
          </div>

          <p className="mt-6 text-[11px] font-semibold tracking-[0.22em] text-[#8b6f47] uppercase">
            ARCHITECTURAL ARCHIVE
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-[#121417] sm:text-5xl">
            Spaces, Craft &amp; Everyday Precision.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4e5562] sm:text-lg">
            Explore light-filled clinical studios, academic commons, boutique
            residences, and curated lifestyle interiors across all four Arcadia
            Castle divisions.
          </p>
        </div>
      </section>

      <GalleryShowcase />

      <section className="border-t border-slate-200/80 bg-[#fafaf8] py-14 sm:py-16">
        <div className="container mx-auto flex flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8b6f47] uppercase">
              PLAN A VISIT
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#121417] sm:text-3xl">
              Interested in experiencing a division in person?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#121417] uppercase transition-colors hover:border-[#121417]"
            >
              <span>Browse Categories</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#121417] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8b6f47]"
            >
              <span>Schedule a Visit</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
