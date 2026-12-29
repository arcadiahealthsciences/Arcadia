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
  categoryIndex: string;
  categoryName: string;
  subSlug?: string;
  subCode?: string;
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
          categoryIndex: cat.index,
          categoryName: cat.name,
          subSlug: sub.slug,
          subCode: sub.code,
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
        categoryIndex: cat.index,
        categoryName: cat.name,
      });
    }
  }

  return items;
}

export default function GalleryShowcase() {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const gridRef = useRef<HTMLDivElement>(null);

  const allItems = useMemo(() => buildArchiveItems(), []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of allItems) {
      counts[item.categorySlug] = (counts[item.categorySlug] ?? 0) + 1;
    }
    return counts;
  }, [allItems]);

  const visibleItems = useMemo(
    () =>
      selectedSlug === "all"
        ? allItems
        : allItems.filter((item) => item.categorySlug === selectedSlug),
    [allItems, selectedSlug]
  );

  useEffect(() => {
    const container = gridRef.current;
    if (!container) return;
    Fancybox.bind(container, "[data-fancybox='arcadia-gallery']", {});
    return () => {
      Fancybox.unbind(container, "[data-fancybox='arcadia-gallery']");
      Fancybox.close();
    };
  }, [selectedSlug]);

  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        {/* Division Filter Tabs */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto border-b border-slate-200/80 px-4 pb-6 sm:mx-0 sm:px-0">
          <button
            type="button"
            onClick={() => setSelectedSlug("all")}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
              selectedSlug === "all"
                ? "border-[#121417] bg-[#121417] text-white"
                : "border-slate-200 bg-white text-[#4e5562] hover:border-slate-400 hover:text-[#121417]"
            }`}
          >
            <span>All Spaces</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                selectedSlug === "all"
                  ? "bg-white/15 text-white"
                  : "bg-[#f4f4f1] text-[#525866]"
              }`}
            >
              {allItems.length}
            </span>
          </button>

          {siteData.categories.map((cat) => {
            const active = selectedSlug === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedSlug(cat.slug)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                  active
                    ? "border-[#121417] bg-[#121417] text-white"
                    : "border-slate-200 bg-white text-[#4e5562] hover:border-slate-400 hover:text-[#121417]"
                }`}
              >
                <span className={active ? "text-[#e3cfb0]" : "text-[#8b6f47]"}>
                  {cat.index}
                </span>
                <span>{cat.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/15 text-white"
                      : "bg-[#f4f4f1] text-[#525866]"
                  }`}
                >
                  {categoryCounts[cat.slug] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lightbox Gallery Grid */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item) => {
            const detailHref = item.subSlug
              ? `/categories/${item.categorySlug}/${item.subSlug}`
              : `/categories/${item.categorySlug}`;
            const label = item.subName
              ? `${item.subCode} · ${item.subName}`
              : `${item.categoryIndex} · ${item.categoryName}`;

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-slate-300 hover:shadow-[0_18px_40px_-20px_rgba(18,20,23,0.14)]"
              >
                <a
                  href={item.image}
                  data-fancybox="arcadia-gallery"
                  data-caption={`${item.categoryName} — ${item.caption}`}
                  aria-label={`View ${item.caption} in lightbox`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#f1f0ec]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#121417] uppercase">
                    {item.categoryIndex} · {item.categoryName}
                  </span>
                  <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#121417] shadow-sm transition-colors group-hover:bg-[#121417] group-hover:text-white">
                    <Expand className="h-4 w-4" />
                  </span>
                </a>

                <div className="flex flex-1 items-center justify-between gap-3 border-t border-slate-100 bg-white px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-semibold tracking-[0.16em] text-[#8b6f47] uppercase">
                      {label}
                    </p>
                    <h2 className="mt-1 truncate text-sm font-semibold text-[#121417]">
                      {item.caption}
                    </h2>
                  </div>

                  <Link
                    href={detailHref}
                    aria-label={`Open ${item.subName ?? item.categoryName}`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#121417] transition-colors hover:border-[#121417] hover:bg-[#121417] hover:text-white"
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
