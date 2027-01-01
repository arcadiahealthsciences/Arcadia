import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function AboutPreviewSection() {
  const { about } = siteData;

  const campusPhotos = [
    {
      image: about.campusImage,
      alt: about.campusAlt,
    },
    {
      image: about.secondaryImage,
      alt: about.secondaryAlt,
    },
    ...siteData.categories.map((cat) => ({
      image: cat.image,
      alt: cat.alt,
    })),
    ...siteData.categories
      .map((cat) => cat.innerCategories[0])
      .filter((sub) => sub !== undefined)
      .map((sub) => ({
        image: sub.image,
        alt: sub.alt,
      })),
  ];

  // Deduplicate by image path
  const seen = new Set<string>();
  const uniquePhotos = campusPhotos.filter((item) => {
    if (seen.has(item.image)) return false;
    seen.add(item.image);
    return true;
  });

  const loopPhotos = [...uniquePhotos, ...uniquePhotos];

  return (
    <section className="overflow-x-clip border-b border-[#1c1210]/10 bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        {/* About Us Content following standard container width */}
        <div data-aos="fade-up">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#e06b2b]">
                {about.eyebrow}
              </p>

              <h2 className="font-serif-editorial mt-3 text-3xl font-semibold tracking-tight text-[#1c1210] sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
                {about.title}
              </h2>
            </div>

            <Link
              href="/about"
              className="hidden w-fit shrink-0 items-center gap-2 rounded-full bg-[#1b6b40] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#134e2e] sm:inline-flex"
            >
              <span>Read Our Story</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#4a403d]">
            {about.lead}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#1c1210]/10 pt-7 sm:grid-cols-3">
            {about.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border-l-2 border-[#1b6b40]/45 pl-4"
              >
                <h3 className="text-sm font-semibold text-[#1c1210]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4a403d]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Continuous Raw Horizontal Image-Only Auto-Slider inside container (no popup, no pause on hover) */}
        <div className="mt-12 overflow-visible">
          <div className="animate-arcadia-marquee flex w-max gap-4 sm:gap-5">
            {loopPhotos.map((photo, idx) => (
              <div
                key={`${photo.image}-${idx}`}
                className="relative aspect-[16/10] w-[260px] shrink-0 overflow-hidden rounded-2xl border border-[#1c1210]/10 bg-[#f1efeb] sm:w-[320px] lg:w-[360px]"
              >
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 320px, 360px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
