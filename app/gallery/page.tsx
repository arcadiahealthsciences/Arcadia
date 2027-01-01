import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import GalleryShowcase from "@/components/GalleryShowcase";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse real campus, clinical, academic, agricultural, and travel photography across all divisions of Arcadia Castle.",
};

export default function GalleryPage() {
  return (
    <div className="bg-white">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        title="Campus Gallery"
        image="/img/campus-pool-garden.jpg"
        imageAlt="Arcadia Castle pool and landscaped green garden"
      />

      <GalleryShowcase />

      <section className="border-t border-[#1c1210]/10 bg-[#f9f8f6] py-14 sm:py-16">
        <div className="container mx-auto flex flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div>
            <h2 className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#1c1210] sm:text-3xl">
              Want to Experience Arcadia Castle in Person?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#1c1210]/25 bg-white px-6 py-3 text-xs font-semibold text-[#1c1210] transition-colors hover:border-[#1b6b40] hover:text-[#1b6b40]"
            >
              <span>Browse Services</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#1b6b40] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#134e2e]"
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
