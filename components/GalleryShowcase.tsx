"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Fancybox } from "@fancyapps/ui";
import { ArrowUpRight, Expand } from "lucide-react";
import { siteData } from "@/data/siteData";

interface ArchiveItem {
  id: string;
  image: string;
  caption: string;
  alt: string;
  categorySlug: string;
  categoryName: string;
  subSlug?: string;
  subName?: string;
}

function buildArchiveItems(): ArchiveItem[] {
  const seen = new Set<string>();
  const items: ArchiveItem[] = [];

  for (const cat of siteData.categories) {
    for (const sub of cat.innerCategories) {
      for (const photo of sub.gallery) {
        if (seen.has(photo.image)) continue;
        seen.add(photo.image);
        items.push({
          id: `${cat.slug}-${sub.slug}-${items.length}`,
          image: photo.image,
          caption: photo.caption,
          alt: `${sub.name} — ${photo.caption}`,
          categorySlug: cat.slug,
          categoryName: cat.name,
          subSlug: sub.slug,
          subName: sub.name,
        });
      }
    }

    if (!seen.has(cat.image)) {
      seen.add(cat.image);
      items.push({
        id: `${cat.slug}-overview-${items.length}`,
        image: cat.image,
        caption: cat.tagline,
        alt: cat.alt,
        categorySlug: cat.slug,
        categoryName: cat.name,
      });
    }
  }

  return items;
}

export default function GalleryShowcase() {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [selectedSubSlug, setSelectedSubSlug] = useState<string>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const allItems = useMemo(() => buildArchiveItems(), []);

  const activeCategory = useMemo(
    () => siteData.categories.find((c) => c.slug === selectedSlug) ?? null,
    [selectedSlug]
  );

  const visibleItems = useMemo(() => {
    if (selectedSlug === "all") return allItems;
    const catItems = allItems.filter((item) => item.categorySlug === selectedSlug);
    if (selectedSubSlug === "all") return catItems;
    return catItems.filter((item) => item.subSlug === selectedSubSlug);
  }, [allItems, selectedSlug, selectedSubSlug]);

  const handleSelectCategory = (slug: string) => {
    setSelectedSlug(slug);
    setSelectedSubSlug("all");
  };

  useEffect(() => {
    const container = gridRef.current;
    if (!container) return;
    Fancybox.bind(container, "[data-fancybox='arcadia-gallery']", {});
    return () => {
      Fancybox.unbind(container, "[data-fancybox='arcadia-gallery']");
      Fancybox.close();
    };
  }, [selectedSlug, selectedSubSlug]);

  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        {/* Main Category Filter Bar */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto border-b border-[#1c1210]/10 px-4 pb-5 sm:mx-0 sm:px-0">
          <button
            type="button"
            onClick={() => handleSelectCategory("all")}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all ${
              selectedSlug === "all"
                ? "border-[#1b6b40] bg-[#1b6b40] text-white"
                : "border-[#1c1210]/15 bg-white text-[#4a403d] hover:border-[#e06b2b] hover:text-[#1c1210]"
            }`}
          >
            <span>All Spaces</span>
          </button>

          {siteData.categories.map((cat) => {
            const active = selectedSlug === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleSelectCategory(cat.slug)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all ${
                  active
                    ? "border-[#1b6b40] bg-[#1b6b40] text-white"
                    : "border-[#1c1210]/15 bg-white text-[#4a403d] hover:border-[#e06b2b] hover:text-[#1c1210]"
                }`}
              >
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Inner Category Filter Bar */}
        {activeCategory && (
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto border-b border-[#1c1210]/8 bg-[#f9f8f6] px-4 py-3.5 sm:mx-0 sm:rounded-b-2xl sm:px-4">
            <button
              type="button"
              onClick={() => setSelectedSubSlug("all")}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                selectedSubSlug === "all"
                  ? "bg-[#1b6b40] text-white"
                  : "bg-white text-[#4a403d] hover:text-[#1b6b40]"
              }`}
            >
              All {activeCategory.name}
            </button>

            {activeCategory.innerCategories.map((sub) => {
              const active = selectedSubSlug === sub.slug;
              return (
                <button
                  key={sub.slug}
                  type="button"
                  onClick={() => setSelectedSubSlug(sub.slug)}
                  className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#1b6b40] text-white"
                      : "bg-white text-[#4a403d] hover:text-[#1b6b40]"
                  }`}
                >
                  {sub.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Lightbox Gallery Grid */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item) => {
            const detailHref = item.subSlug
              ? `/services/${item.categorySlug}/${item.subSlug}`
              : `/services/${item.categorySlug}`;
            const label = item.subName
              ? `${item.categoryName} · ${item.subName}`
              : item.categoryName;

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#1c1210]/10 bg-white transition-all duration-300 hover:border-[#1b6b40]/50 hover:shadow-[0_18px_40px_-20px_rgba(27,107,64,0.16)]"
              >
                <a
                  href={item.image}
                  data-fancybox="arcadia-gallery"
                  data-caption={`${item.categoryName} — ${item.caption}`}
                  aria-label={`View ${item.caption} in lightbox`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#f1efeb]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#1b6b40] shadow-sm transition-colors group-hover:bg-[#1b6b40] group-hover:text-white">
                    <Expand className="h-4 w-4" />
                  </span>
                </a>

                <div className="flex flex-1 items-center justify-between gap-3 border-t border-[#1c1210]/8 bg-white px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#e06b2b]">
                      {label}
                    </p>
                    <h2 className="mt-0.5 truncate text-sm font-semibold text-[#1c1210]">
                      {item.caption}
                    </h2>
                  </div>

                  <Link
                    href={detailHref}
                    aria-label={`Open ${item.subName ?? item.categoryName}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1c1210]/15 text-[#1c1210] transition-colors hover:border-[#1b6b40] hover:bg-[#1b6b40] hover:text-white"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
