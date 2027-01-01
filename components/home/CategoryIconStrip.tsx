"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import CategoryIcon from "@/components/CategoryIcon";
import { siteData, type CategoryIconKey } from "@/data/siteData";

interface StripCard {
  href: string;
  icon: CategoryIconKey;
  title: string;
  parent: string;
}

const stripCards: StripCard[] = siteData.categories.flatMap((cat) =>
  cat.innerCategories.map((sub) => ({
    href: `/services/${cat.slug}/${sub.slug}`,
    icon: sub.icon,
    title: sub.name,
    parent: cat.name,
  }))
);

export default function CategoryIconStrip() {
  const swiperRef = useRef<SwiperInstance | null>(null);

  return (
    <section className="overflow-x-clip border-b border-[#1c1210]/10 bg-white py-12 sm:py-14">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div
          data-aos="fade-up"
          className="flex items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-semibold text-[#e06b2b]">
              Explore by Practice
            </p>
            <h2 className="font-serif-editorial mt-1 text-2xl font-semibold tracking-tight text-[#1c1210] sm:text-3xl">
              Specialized Campus Categories
            </h2>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Scroll categories left"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1c1210]/15 bg-white text-[#1c1210] transition-colors hover:border-[#1b6b40] hover:text-[#1b6b40]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Scroll categories right"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1c1210]/15 bg-white text-[#1c1210] transition-colors hover:border-[#1b6b40] hover:text-[#1b6b40]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Overflow-visible Swiper with vertical padding so hover never clips */}
        <div className="mt-4">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            slidesPerView="auto"
            spaceBetween={16}
            grabCursor
            className="overflow-visible! py-3!"
          >
            {stripCards.map((card, idx) => (
              <SwiperSlide
                key={`${card.href}-${idx}`}
                className="w-[162px]! sm:w-[180px]!"
              >
                <Link
                  href={card.href}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(idx * 35, 220)}
                  className="group flex aspect-square w-full flex-col justify-between rounded-2xl border border-[#1c1210]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#1b6b40]/60 hover:shadow-[0_14px_30px_-14px_rgba(27,107,64,0.2)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#1b6b40]/20 bg-[#eaf4ee] text-[#134e2e] transition-colors group-hover:border-[#1b6b40] group-hover:bg-[#1b6b40] group-hover:text-white">
                      <CategoryIcon name={card.icon} className="h-6 w-6" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#786d69] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1b6b40]" />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold text-[#1b6b40]">
                      {card.parent}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-[#1c1210] group-hover:text-[#1b6b40]">
                      {card.title}
                    </h3>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
