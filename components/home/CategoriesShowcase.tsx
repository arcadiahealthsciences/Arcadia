"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { siteData } from "@/data/siteData";

const featuredPairs: { categorySlug: string; subSlug: string }[] = [
  { categorySlug: "healthcare", subSlug: "ayurveda" },
  { categorySlug: "healthcare", subSlug: "dental" },
  { categorySlug: "education", subSlug: "martial-arts-swimming" },
  { categorySlug: "agriculture", subSlug: "organic-orchards" },
  { categorySlug: "tours-travels", subSlug: "campus-retreats" },
];

const featuredServices = featuredPairs
  .map(({ categorySlug, subSlug }) => {
    const category = siteData.categories.find((c) => c.slug === categorySlug);
    const service = category?.innerCategories.find((s) => s.slug === subSlug);
    if (!category || !service) return null;
    return {
      categoryName: category.name,
      categorySlug: category.slug,
      service,
    };
  })
  .filter((item): item is NonNullable<typeof item> => item !== null);

export default function CategoriesShowcase() {
  return (
    <section className="overflow-x-clip border-b border-[#1c1210]/10 bg-[#f9f8f6] py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-6 border-b border-[#1c1210]/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold text-[#e06b2b]">
              Featured Services
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-semibold tracking-tight text-[#1c1210] sm:text-4xl">
              Specialized Care &amp; Programs
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#4a403d] md:text-right">
              Selected practices across healthcare, education, agriculture, and
              campus retreats.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b6b40] transition-colors hover:text-[#134e2e]"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Overflow-visible Swiper showing 5 featured services */}
        <div className="arcadia-dark-dots mt-10">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{
              delay: 4600,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            rewind
            spaceBetween={16}
            slidesPerView={1.15}
            breakpoints={{
              640: { slidesPerView: 1.6, spaceBetween: 20 },
              768: { slidesPerView: 2.2, spaceBetween: 24 },
              1024: { slidesPerView: 3.15, spaceBetween: 24 },
            }}
            className="overflow-visible! pb-12!"
          >
            {featuredServices.map(({ categoryName, categorySlug, service }) => {
              const href = `/services/${categorySlug}/${service.slug}`;
              return (
                <SwiperSlide key={href} className="h-auto!">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#1c1210]/10 bg-white transition-all duration-300 hover:border-[#1b6b40]/50 hover:shadow-[0_20px_45px_-20px_rgba(27,107,64,0.16)]">
                    <Link
                      href={href}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#f1efeb]"
                    >
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 32vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-3.5 left-3.5 rounded-full border border-[#1c1210]/10 bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#1b6b40] shadow-xs backdrop-blur-xs">
                        {categoryName}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <Link href={href}>
                          <h3 className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#1c1210] transition-colors group-hover:text-[#1b6b40]">
                            {service.name}
                          </h3>
                        </Link>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4a403d]">
                          {service.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-2">
                        <Link
                          href={href}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b6b40] transition-colors hover:text-[#134e2e]"
                        >
                          <span>Read More</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
