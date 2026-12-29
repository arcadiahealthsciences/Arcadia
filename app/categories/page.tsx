import type { Metadata } from "next";
import Link from "next/link";
import CategoriesDirectory from "@/components/CategoriesDirectory";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Explore Arcadia Castle's four main categories and ten specialized inner divisions across Healthcare, Education, Living & Hospitality, and Lifestyle & Craft.",
};

export default function CategoriesPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200/80 bg-[#fafaf8] py-14 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 text-xs text-[#767d89]">
            <Link href="/" className="transition-colors hover:text-[#121417]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#121417]">Categories</span>
          </div>

          <p className="mt-6 text-[11px] font-semibold tracking-[0.22em] text-[#8b6f47] uppercase">
            MULTI-CATEGORY ARCHITECTURE
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-[#121417] sm:text-5xl">
            Four Core Divisions, Ten Inner Categories.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4e5562] sm:text-lg">
            Filter by main vertical below or navigate directly into any inner
            division to view services, highlights, gallery imagery, and inquiry
            pathways.
          </p>
        </div>
      </section>

      <CategoriesDirectory />
    </div>
  );
}
