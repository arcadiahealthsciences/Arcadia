"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Fancybox } from "@fancyapps/ui";
import { ArrowRight, Expand } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function CategoryExplorer() {
  const [activeSlug, setActiveSlug] = useState(siteData.categories[0].slug);

  const activeCategory =
    siteData.categories.find((cat) => cat.slug === activeSlug) ??
    siteData.categories[0];

  useEffect(() => {
    Fancybox.bind("[data-fancybox='explorer-gallery']", {});
    return () => {
      Fancybox.unbind("[data-fancybox='explorer-gallery']");
    };
  }, [activeSlug]);

  return (
    <section className="border-b border-slate-200/80 bg-[#fafaf8] py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div
          data-aos="fade-up"
          className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8b6f47] uppercase">
              INNER CATEGORY ARCHITECTURE
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#121417] sm:text-4xl">
              Explore Divisions by Vertical
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4e5562]">
            Select any main category below to preview its inner sub-categories and
            navigate straight into individual service pages.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2">
          {siteData.categories.map((cat) => {
            const isActive = cat.slug === activeCategory.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveSlug(cat.slug)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                  isActive
                    ? "border-[#121417] bg-[#121417] text-white"
                    : "border-slate-200 bg-white text-[#4e5562] hover:border-slate-400 hover:text-[#121417]"
                }`}
              >
                <span
                  className={isActive ? "text-[#e3cfb0]" : "text-[#8b6f47]"}
                >
                  {cat.index}
                </span>
                <span>{cat.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-[#f4f4f1] text-[#525866]"
                  }`}
                >
                  {cat.innerCategories.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Division Header Summary */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8b6f47] uppercase">
              Division {activeCategory.index} ·{" "}
              {activeCategory.innerCategories.length} Inner Categories
            </p>
            <h3 className="mt-1 text-xl font-semibold text-[#121417]">
              {activeCategory.name}
            </h3>
            <p className="mt-1 text-sm text-[#4e5562]">
              {activeCategory.tagline}
            </p>
          </div>
          <Link
            href={`/categories/${activeCategory.slug}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#121417] uppercase transition-colors hover:border-[#121417] hover:bg-[#121417] hover:text-white"
          >
            <span>Open Division Page</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Inner Category Cards Grid (adapts naturally to 4 or 2 items) */}
        <div
          className={`mt-6 grid grid-cols-1 gap-6 ${
            activeCategory.innerCategories.length === 4
              ? "md:grid-cols-2 lg:grid-cols-4"
              : "md:grid-cols-2"
          }`}
        >
          {activeCategory.innerCategories.map((sub) => (
            <div
              key={sub.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all hover:border-slate-300 hover:shadow-[0_18px_40px_-20px_rgba(18,20,23,0.14)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f5f5f3]">
                <Image
                  src={sub.image}
                  alt={sub.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <a
                  href={sub.image}
                  data-fancybox="explorer-gallery"
                  data-caption={`${activeCategory.name} — ${sub.name}`}
                  aria-label={`Preview ${sub.name} photo`}
                  className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#121417] opacity-90 shadow-sm backdrop-blur-sm transition-all hover:bg-[#121417] hover:text-white"
                >
                  <Expand className="h-4 w-4" />
                </a>
                <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#121417] uppercase">
                  {sub.code}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h4 className="text-lg font-semibold text-[#121417]">
                    {sub.name}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4e5562]">
                    {sub.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link
                    href={`/categories/${activeCategory.slug}/${sub.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#121417] uppercase transition-colors hover:text-[#8b6f47]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
