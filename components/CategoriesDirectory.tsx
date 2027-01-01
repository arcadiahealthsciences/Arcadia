"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Fancybox } from "@fancyapps/ui";
import { ArrowRight, Expand } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { siteData } from "@/data/siteData";

export default function CategoriesDirectory() {
  useEffect(() => {
    Fancybox.bind("[data-fancybox='services-hub']", {});
    return () => {
      Fancybox.unbind("[data-fancybox='services-hub']");
    };
  }, []);

  return (
    <div>
      {siteData.categories.map((cat, index) => (
        <section
          key={cat.slug}
          className={`overflow-x-clip border-b border-[#1c1210]/10 py-14 sm:py-18 ${
            index % 2 === 0 ? "bg-white" : "bg-[#f9f8f6]"
          }`}
        >
          <div className="container mx-auto px-4 sm:px-8 lg:px-12">
            {/* Main Division Heading & Description (No Main Image) */}
            <div
              data-aos="fade-up"
              className="flex flex-col justify-between gap-4 border-b border-[#1c1210]/10 pb-7 md:flex-row md:items-end"
            >
              <div className="max-w-2xl">
                <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#1c1210] sm:text-4xl">
                  {cat.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4a403d] sm:text-base">
                  {cat.description}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <Link
                  href={`/services/${cat.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b6b40] transition-colors hover:text-[#134e2e]"
                >
                  <span>Explore {cat.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Sub-Services Swiper (follows 1.15 mobile + overflow-visible pattern) */}
            <div className="arcadia-dark-dots mt-9">
              <Swiper
                modules={[Pagination]}
                pagination={{ clickable: true }}
                spaceBetween={16}
                slidesPerView={1.15}
                breakpoints={{
                  640: { slidesPerView: 1.6, spaceBetween: 20 },
                  768: { slidesPerView: 2.2, spaceBetween: 24 },
                  1024: {
                    slidesPerView: cat.innerCategories.length === 3 ? 3 : 3.15,
                    spaceBetween: 24,
                  },
                }}
                className="overflow-visible! pb-12!"
              >
                {cat.innerCategories.map((sub) => (
                  <SwiperSlide key={sub.slug} className="h-auto!">
                    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#1c1210]/10 bg-white transition-all hover:border-[#1b6b40]/45 hover:shadow-[0_16px_36px_-18px_rgba(27,107,64,0.18)]">
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f1efeb]">
                        <Image
                          src={sub.image}
                          alt={sub.alt}
                          fill
                          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 31vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <a
                          href={sub.image}
                          data-fancybox="services-hub"
                          data-caption={`${cat.name} — ${sub.name}`}
                          aria-label={`Zoom ${sub.name} photo`}
                          className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#1b6b40] shadow-sm transition-colors hover:bg-[#1b6b40] hover:text-white"
                        >
                          <Expand className="h-3.5 w-3.5" />
                        </a>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <Link href={`/services/${cat.slug}/${sub.slug}`}>
                            <h3 className="text-lg font-semibold text-[#1c1210] transition-colors group-hover:text-[#1b6b40]">
                              {sub.name}
                            </h3>
                          </Link>
                          <p className="mt-2 text-sm leading-relaxed text-[#4a403d]">
                            {sub.summary}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-[#1c1210]/8 pt-3.5">
                          <Link
                            href={`/services/${cat.slug}/${sub.slug}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b6b40] transition-colors hover:text-[#134e2e]"
                          >
                            <span>View Details</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
