import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function AboutPreviewSection() {
  const { about } = siteData;

  return (
    <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Frame */}
          <div data-aos="fade-up" className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#fafaf8] p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#f1f0ec]">
                <Image
                  src={about.founder.image}
                  alt={about.founder.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between px-3 pt-4 pb-2">
                <div>
                  <p className="text-sm font-semibold text-[#121417]">
                    {about.founder.name}
                  </p>
                  <p className="text-xs text-[#525866]">{about.founder.role}</p>
                </div>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#8b6f47] uppercase">
                  Vision
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Content */}
          <div data-aos="fade-up" data-aos-delay="80" className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8b6f47] uppercase">
              {about.eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#121417] sm:text-4xl">
              {about.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#4e5562]">
              {about.lead}
            </p>

            <blockquote className="mt-7 border-l-2 border-[#8b6f47] pl-5 font-serif-editorial text-2xl leading-snug text-[#121417] italic">
              &ldquo;{about.founder.quote}&rdquo;
            </blockquote>

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-slate-100 pt-7 sm:grid-cols-3">
              {about.pillars.map((pillar) => (
                <div key={pillar.number}>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#8b6f47]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-1.5 text-sm font-semibold text-[#121417]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525866]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#121417] bg-white px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase transition-all hover:bg-[#121417] hover:text-white"
              >
                <span>Read About Us</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
