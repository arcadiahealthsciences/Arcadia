"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Fancybox } from "@fancyapps/ui";
import { ArrowRight, Expand } from "lucide-react";

const featuredGalleryItems = [
  {
    image: "/img/campus-building-front.jpg",
    division: "Campus Grounds",
    caption: "Arcadia Castle Main Campus",
    href: "/about",
  },
  {
    image: "/img/health-dental-studio.jpg",
    division: "Healthcare",
    caption: "Modern Dental Care Operatory",
    href: "/services/healthcare/dental",
  },
  {
    image: "/img/health-ayurveda-herbal-garden.jpg",
    division: "Healthcare",
    caption: "Ayurveda Medicinal & Herbal Grounds",
    href: "/services/healthcare/ayurveda",
  },
  {
    image: "/img/edu-swimming-coaching.jpg",
    division: "Education",
    caption: "Guided Youth Swimming Academy",
    href: "/services/education/martial-arts-swimming",
  },
  {
    image: "/img/agri-orchard-harvest.jpg",
    division: "Agriculture",
    caption: "Organic Fruit Orchard Harvest",
    href: "/services/agriculture/organic-orchards",
  },
  {
    image: "/img/tours-retreat-poolside.jpg",
    division: "Tours & Travels",
    caption: "Poolside Campus Day Retreats",
    href: "/services/tours-travels/campus-retreats",
  },
];

export default function FeaturedGallerySection() {
  useEffect(() => {
    Fancybox.bind("[data-fancybox='home-featured-gallery']", {});
    return () => {
      Fancybox.unbind("[data-fancybox='home-featured-gallery']");
    };
  }, []);

  return (
    <section className="border-b border-[#1c1210]/10 bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div
          data-aos="fade-up"
          className="flex flex-col justify-between gap-6 border-b border-[#1c1210]/10 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold text-[#e06b2b]">
              Featured Gallery
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-semibold tracking-tight text-[#1c1210] sm:text-4xl">
              Moments Across Arcadia Castle
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#4a403d] md:text-right">
              Real photography from our clinics, academies, orchards, and
              tranquil retreat spaces in Chalakudy.
            </p>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b6b40] transition-colors hover:text-[#134e2e]"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredGalleryItems.map((item, idx) => (
            <article
              key={item.image}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#1c1210]/10 bg-[#f9f8f6] transition-all duration-300 hover:border-[#1b6b40]/50 hover:bg-white hover:shadow-[0_18px_40px_-20px_rgba(27,107,64,0.16)]"
            >
              <a
                href={item.image}
                data-fancybox="home-featured-gallery"
                data-caption={`${item.division} — ${item.caption}`}
                aria-label={`Open ${item.caption} in lightbox`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#f1efeb]"
              >
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#1b6b40] shadow-sm transition-colors group-hover:bg-[#1b6b40] group-hover:text-white">
                  <Expand className="h-4 w-4" />
                </span>
              </a>

              <div className="flex items-center justify-between gap-3 border-t border-[#1c1210]/8 bg-white px-5 py-4">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#e06b2b]">
                    {item.division}
                  </p>
                  <h3 className="mt-0.5 truncate text-sm font-semibold text-[#1c1210]">
                    {item.caption}
                  </h3>
                </div>
                <Link
                  href={item.href}
                  aria-label={`Explore ${item.division}`}
                  className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#1b6b40] transition-colors hover:text-[#134e2e]"
                >
                  <span>Visit</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
