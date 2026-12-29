import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function CategoriesShowcase() {
  return (
    <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8b6f47] uppercase">
              FOUR CORE VERTICALS
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#121417] sm:text-4xl">
              Specialized Categories
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#4e5562] md:text-right">
              Four distinct domains organized into dedicated sub-practices for clarity,
              depth, and effortless navigation.
            </p>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase transition-colors hover:text-[#8b6f47]"
            >
              <span>All Category Pages</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {siteData.categories.map((cat, idx) => (
            <article
              key={cat.slug}
              data-aos="fade-up"
              data-aos-delay={idx * 70}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:border-slate-300 hover:shadow-[0_20px_45px_-20px_rgba(18,20,23,0.14)]"
            >
              <Link
                href={`/categories/${cat.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#f5f5f3]"
              >
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#121417] uppercase backdrop-blur-sm">
                  <span className="text-[#8b6f47]">{cat.index}</span>
                  <span>{cat.innerCategories.length} Inner Categories</span>
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <Link href={`/categories/${cat.slug}`}>
                      <h3 className="text-2xl font-semibold tracking-tight text-[#121417] transition-colors group-hover:text-[#8b6f47]">
                        {cat.name}
                      </h3>
                    </Link>
                    <Link
                      href={`/categories/${cat.slug}`}
                      aria-label={`Open ${cat.name}`}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#121417] transition-colors group-hover:border-[#121417] group-hover:bg-[#121417] group-hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4e5562]">
                    {cat.summary}
                  </p>

                  {/* Inner Category Pills */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-[#767d89] uppercase">
                      Inner Divisions
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {cat.innerCategories.map((sub) => (
                        <Link
                          key={sub.slug}
                          href={`/categories/${cat.slug}/${sub.slug}`}
                          className="rounded-lg border border-slate-200/90 bg-[#fafaf8] px-3 py-1.5 text-xs font-medium text-[#121417] transition-colors hover:border-[#121417] hover:bg-white"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase transition-colors hover:text-[#8b6f47]"
                  >
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
