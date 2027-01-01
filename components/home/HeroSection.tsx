"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { ArrowRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-animate-first", {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "all",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative w-full overflow-hidden bg-[#1c1210]"
    >
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 5600, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        slidesPerView={1}
        className="w-full"
      >
        {siteData.hero.slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative h-[540px] w-full sm:h-[620px] lg:h-[680px]">
              {slide.type === "video" ? (
                <video
                  src={slide.src}
                  poster={slide.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  {/* Mobile / Tablet Image (< lg) */}
                  <Image
                    src={slide.mobileSrc ?? slide.src}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1023px) 100vw, 1px"
                    className="object-cover lg:hidden"
                  />
                  {/* Desktop Image (>= lg) */}
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="(min-width: 1024px) 100vw, 1px"
                    className="hidden object-cover lg:block"
                  />
                </>
              )}

              {/* Warm dark scrim grounded in logo espresso tone */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#1c1210]/82 via-[#1c1210]/48 to-[#1c1210]/15" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1210]/65 via-transparent to-transparent" />

              <div className="relative z-10 container mx-auto flex h-full items-center px-4 sm:px-8 lg:px-12">
                <div className="max-w-3xl">
                  <p
                    className={`${idx === 0 ? "hero-animate-first " : ""}inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/12 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-xs`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e06b2b]" />
                    <span>{slide.eyebrow}</span>
                  </p>

                  <h1
                    className={`${idx === 0 ? "hero-animate-first " : ""}font-serif-editorial mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[64px] lg:leading-[1.06]`}
                  >
                    {slide.title}
                  </h1>

                  <p
                    className={`${idx === 0 ? "hero-animate-first " : ""}mt-5 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg`}
                  >
                    {slide.subtitle}
                  </p>

                  <div
                    className={`${idx === 0 ? "hero-animate-first " : ""}mt-8 flex flex-wrap items-center gap-3.5`}
                  >
                    <Link
                      href={slide.href}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#1b6b40] px-7 py-3.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#134e2e]"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-[#1c1210]"
                    >
                      <span>Contact Us</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
