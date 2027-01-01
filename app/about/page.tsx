import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Eye, Target } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Arcadia Castle in Chalakudy — our story, vision, and mission as a calm green biodiversity campus.",
};

export default function AboutPage() {
  const { about, categories } = siteData;

  return (
    <div className="bg-white">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        title="About Arcadia Castle"
        image="/img/campus-building-front.jpg"
        imageAlt="Arcadia Castle main campus building at Green Garden Avenue, Chalakudy"
      />

      {/* Section 1: About Us Main Content & Campus Video */}
      <section className="border-b border-[#1c1210]/10 py-14 sm:py-18">
        <div className="container mx-auto px-2 sm:px-4 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div data-aos="fade-up" className="lg:col-span-7">
              <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#1c1210] sm:text-4xl">
                {about.title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#4a403d]">
                {about.lead}
              </p>

              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#4a403d]">
                {about.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#1c1210]/10 pt-8 sm:grid-cols-3">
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

            <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#1c1210]/10 bg-[#f9f8f6] p-2.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#1c1210]">
                  <video
                    src="/video/arcadia-campus-harvest.mp4"
                    poster="/img/campus-pool-garden.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Our Vision & Our Mission */}
      <section className="border-b border-[#1c1210]/10 bg-[#f9f8f6] py-14 sm:py-18">
        <div className="container mx-auto px-2 sm:px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Our Vision */}
            <div
              data-aos="fade-up"
              className="rounded-3xl border border-[#1c1210]/10 bg-white p-8 sm:p-10"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4ee] text-[#1b6b40]">
                <Eye className="h-5 w-5" />
              </span>
              <h2 className="font-serif-editorial mt-5 text-3xl font-semibold tracking-tight text-[#1c1210]">
                Our Vision
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4a403d]">
                {about.vision}
              </p>
            </div>

            {/* Our Mission */}
            <div
              data-aos="fade-up"
              data-aos-delay="80"
              className="rounded-3xl border border-[#1c1210]/10 bg-white p-8 sm:p-10"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf4ee] text-[#1b6b40]">
                <Target className="h-5 w-5" />
              </span>
              <h2 className="font-serif-editorial mt-5 text-3xl font-semibold tracking-tight text-[#1c1210]">
                Our Mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4a403d]">
                {about.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Text-Only Separate Services Box */}
      <section className="bg-white py-12 sm:py-14">
        <div className="container mx-auto px-2 sm:px-4 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#1c1210]/10 bg-[#f9f8f6] p-6 sm:p-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold text-[#e06b2b]">
                Services
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/services/${cat.slug}`}
                    className="rounded-full border border-[#1c1210]/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1c1210] transition-colors hover:border-[#1b6b40] hover:text-[#1b6b40]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/services"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#1b6b40] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#134e2e]"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
