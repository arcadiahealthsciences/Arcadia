"use client";

import { Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { siteData } from "@/data/siteData";

export default function TestimonialsSection() {
  return (
    <section className="overflow-x-clip bg-[#f9f8f6] py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-4 border-b border-[#1c1210]/10 pb-7 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-semibold text-[#e06b2b]">
              Community Voices
            </p>
            <h2 className="font-serif-editorial mt-1.5 text-3xl font-semibold tracking-tight text-[#1c1210] sm:text-4xl">
              Trusted by Families &amp; Visitors
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4a403d]">
            Words from patients, parents, and community groups who visit Arcadia
            Castle in Chalakudy.
          </p>
        </div>

        <div className="arcadia-dark-dots mt-10">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{
              delay: 4200,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            rewind
            spaceBetween={16}
            slidesPerView={1.15}
            breakpoints={{
              640: { slidesPerView: 1.5, spaceBetween: 20 },
              768: { slidesPerView: 2.15, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="overflow-visible! pb-12!"
          >
            {siteData.testimonials.map((item) => (
              <SwiperSlide key={item.name} className="h-auto!">
                <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[#1c1210]/10 bg-white p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-[#eaf4ee] px-3 py-1 text-xs font-semibold text-[#1b6b40]">
                        {item.division}
                      </span>
                      <Quote className="h-5 w-5 text-[#1b6b40]/35" />
                    </div>

                    <p className="font-serif-editorial mt-5 text-xl leading-snug text-[#1c1210] italic">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="mt-6 border-t border-[#1c1210]/8 pt-4">
                    <p className="text-sm font-semibold text-[#1c1210]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#786d69]">{item.role}</p>
                  </footer>
                </blockquote>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
