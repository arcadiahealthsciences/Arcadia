"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative overflow-x-clip border-b border-slate-200/80 bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <p className="hero-animate text-[11px] font-semibold tracking-[0.22em] text-[#8b6f47] uppercase">
              {siteData.hero.eyebrow}
            </p>

            <h1 className="hero-animate mt-4 text-4xl font-semibold tracking-tight text-[#121417] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Clarity, Craft &{" "}
              <span className="font-serif-editorial font-medium italic text-[#8b6f47]">
                Multi-Category
              </span>{" "}
              Excellence.
            </h1>

            <p className="hero-animate mt-6 max-w-xl text-base leading-relaxed text-[#4e5562] sm:text-[17px]">
              {siteData.hero.subheadline}
            </p>

            <div className="hero-animate mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={siteData.hero.primaryCta.href}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#121417] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-all hover:bg-[#8b6f47]"
              >
                <span>{siteData.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={siteData.hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase transition-colors hover:border-[#121417]"
              >
                <span>{siteData.hero.secondaryCta.label}</span>
              </Link>
            </div>

            {/* Quick Category Pills */}
            <div className="hero-animate mt-10 border-t border-slate-100 pt-6">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#767d89] uppercase">
                Active Divisions
              </p>
              <div className="no-scrollbar -mx-4 mt-3 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
                {siteData.categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-[#fafaf8] px-3.5 py-1.5 text-xs font-medium text-[#121417] transition-colors hover:border-[#121417] hover:bg-white"
                  >
                    <span className="text-[10px] font-semibold text-[#8b6f47]">
                      {cat.index}
                    </span>
                    <span>{cat.name}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#767d89] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#121417]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Curated Architectural Swiper Frame */}
          <div className="hero-animate min-w-0 lg:col-span-6">
            <div className="overflow-visible md:overflow-hidden md:rounded-xl md:border md:border-slate-200/90 md:bg-[#f7f7f5] md:p-2.5">
              <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 4200, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                loop
                slidesPerView={1.1}
                spaceBetween={16}
                breakpoints={{
                  768: {
                    spaceBetween: 10,
                  },
                }}
                className="arcadia-hero-swiper !overflow-visible !pb-7 md:!overflow-hidden md:rounded-lg"
              >
                {siteData.hero.slides.map((slide, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#f1f0ec]">
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 92vw, 45vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5 text-white sm:p-6">
                        <p className="text-[10px] font-semibold tracking-[0.2em] text-white/80 uppercase">
                          {slide.category}
                        </p>
                        <p className="mt-1 text-lg font-medium tracking-tight sm:text-xl">
                          {slide.title}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
