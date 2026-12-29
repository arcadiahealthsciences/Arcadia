"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Fancybox } from "@fancyapps/ui";
import { ArrowRight, Expand } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function CategoriesDirectory() {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  const visibleCategories =
    selectedSlug === "all"
      ? siteData.categories
      : siteData.categories.filter((cat) => cat.slug === selectedSlug);

  useEffect(() => {
    Fancybox.bind("[data-fancybox='categories-hub']", {});
    return () => {
      Fancybox.unbind("[data-fancybox='categories-hub']");
    };
  }, [selectedSlug]);

  return (
    <div className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        {/* Filter Tabs */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-slate-200/80 pb-6">
          <button
            type="button"
            onClick={() => setSelectedSlug("all")}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
              selectedSlug === "all"
                ? "border-[#121417] bg-[#121417] text-white"
                : "border-slate-200 bg-white text-[#4e5562] hover:border-slate-400 hover:text-[#121417]"
            }`}
          >
            <span>All Categories</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] ${
                selectedSlug === "all"
                  ? "bg-white/15 text-white"
                  : "bg-[#f4f4f1] text-[#525866]"
              }`}
            >
              4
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
                  {cat.innerCategories.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Sections */}
        <div className="mt-12 space-y-16">
          {visibleCategories.map((cat) => (
            <section
              key={cat.slug}
              className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:p-10"
            >
              {/* Main Category Banner */}
              <div className="grid grid-cols-1 items-center gap-8 border-b border-slate-100 pb-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#8b6f47] uppercase">
                      Division {cat.index}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-[#fafaf8] px-3 py-1 text-[11px] font-medium text-[#525866]">
                      {cat.innerCategories.length} Inner Categories
                    </span>
                  </div>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#121417] sm:text-4xl">
                    {cat.name}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4e5562] sm:text-base">
                    {cat.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={`/categories/${cat.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#121417] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8b6f47]"
                    >
                      <span>Open {cat.name} Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/contact?category=${cat.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#121417] uppercase transition-colors hover:border-[#121417]"
                    >
                      <span>Inquire</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#f5f5f3]">
                    <Image
                      src={cat.image}
                      alt={cat.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Inner Categories Grid */}
              <div className="mt-8">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#767d89] uppercase">
                  Inner Categories in {cat.name}
                </p>

                <div
                  className={`mt-5 grid grid-cols-1 gap-6 ${
                    cat.innerCategories.length === 4
                      ? "md:grid-cols-2 xl:grid-cols-4"
                      : "md:grid-cols-2"
                  }`}
                >
                  {cat.innerCategories.map((sub) => (
                    <article
                      key={sub.slug}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#fafaf8] transition-all hover:border-slate-300 hover:bg-white hover:shadow-[0_16px_36px_-18px_rgba(18,20,23,0.14)]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f1f0ec]">
                        <Image
                          src={sub.image}
                          alt={sub.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <a
                          href={sub.image}
                          data-fancybox="categories-hub"
                          data-caption={`${cat.name} — ${sub.name}`}
                          aria-label={`Zoom ${sub.name} photo`}
                          className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#121417] shadow-sm transition-colors hover:bg-[#121417] hover:text-white"
                        >
                          <Expand className="h-3.5 w-3.5" />
                        </a>
                        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#121417] uppercase">
                          {sub.code}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h3 className="text-lg font-semibold text-[#121417]">
                            {sub.name}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#8b6f47]">
                            {sub.tagline}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#4e5562]">
                            {sub.summary}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-slate-200/70 pt-3.5">
                          <Link
                            href={`/categories/${cat.slug}/${sub.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#121417] uppercase transition-colors hover:text-[#8b6f47]"
                          >
                            <span>View Inner Category</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
