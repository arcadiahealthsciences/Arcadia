import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Arcadia Castle, our multi-sector vision across Healthcare, Education, Living & Hospitality, and Lifestyle & Craft.",
};

export default function AboutPage() {
  const { about, categories } = siteData;

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-slate-200/80 bg-[#fafaf8] py-14 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 text-xs text-[#767d89]">
            <Link href="/" className="transition-colors hover:text-[#121417]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#121417]">About Us</span>
          </div>

          <p className="mt-6 text-[11px] font-semibold tracking-[0.22em] text-[#8b6f47] uppercase">
            {about.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-[#121417] sm:text-5xl">
            {about.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4e5562] sm:text-lg">
            {about.lead}
          </p>
        </div>
      </section>

      {/* Story & Leadership Portrait */}
      <section className="border-b border-slate-200/80 py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-[#fafaf8] p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#f1f0ec]">
                  <Image
                    src={about.founder.image}
                    alt={about.founder.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="px-3 pt-4 pb-2">
                  <p className="text-sm font-semibold text-[#121417]">
                    {about.founder.name}
                  </p>
                  <p className="text-xs text-[#525866]">{about.founder.role}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8b6f47] uppercase">
                OUR PERSPECTIVE
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-tight text-[#121417]">
                One standard of clarity across four distinct disciplines.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4e5562]">
                {about.storyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <blockquote className="mt-8 border-l-2 border-[#8b6f47] pl-5 font-serif-editorial text-2xl leading-snug text-[#121417] italic">
                &ldquo;{about.founder.quote}&rdquo;
              </blockquote>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-100 pt-8 sm:grid-cols-3">
                {about.pillars.map((pillar) => (
                  <div key={pillar.number}>
                    <span className="text-xs font-semibold text-[#8b6f47]">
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
            </div>
          </div>
        </div>
      </section>

      {/* Division Directory Overview */}
      <section className="bg-[#fafaf8] py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8b6f47] uppercase">
                PORTFOLIO STRUCTURE
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#121417]">
                Four Divisions, Ten Specialized Units
              </h2>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase hover:text-[#8b6f47]"
            >
              <span>Browse Full Categories</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {categories.map((cat) => (
              <div
                key={cat.slug}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[#8b6f47] uppercase">
                    Division {cat.index}
                  </span>
                  <span className="rounded-full bg-[#fafaf8] px-3 py-1 text-[11px] font-medium text-[#525866]">
                    {cat.innerCategories.length} Inner Categories
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-semibold text-[#121417]">
                  {cat.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4e5562]">
                  {cat.description}
                </p>

                <ul className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
                  {cat.innerCategories.map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        href={`/categories/${cat.slug}/${sub.slug}`}
                        className="flex items-center justify-between py-3 text-sm text-[#121417] transition-colors hover:text-[#8b6f47]"
                      >
                        <span className="font-medium">{sub.name}</span>
                        <span className="text-xs text-[#767d89]">{sub.code}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#121417] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8b6f47]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
