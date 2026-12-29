import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import GalleryLightbox from "@/components/GalleryLightbox";
import { siteData } from "@/data/siteData";

type PageProps = {
  params: Promise<{ slug: string; subSlug: string }>;
};

export function generateStaticParams() {
  return siteData.categories.flatMap((cat) =>
    cat.innerCategories.map((sub) => ({
      slug: cat.slug,
      subSlug: sub.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug, subSlug } = await params;
  const category = siteData.categories.find((c) => c.slug === slug);
  const sub = category?.innerCategories.find((s) => s.slug === subSlug);
  if (!category || !sub) {
    return { title: "Division Not Found" };
  }
  return {
    title: `${sub.name} — ${category.name}`,
    description: sub.summary,
  };
}

export default async function InnerCategoryPage({ params }: PageProps) {
  const { slug, subSlug } = await params;
  const category = siteData.categories.find((c) => c.slug === slug);
  const sub = category?.innerCategories.find((s) => s.slug === subSlug);

  if (!category || !sub) {
    notFound();
  }

  const siblingSubs = category.innerCategories.filter(
    (item) => item.slug !== sub.slug
  );

  return (
    <div className="bg-white">
      {/* Header & Feature Photo */}
      <section className="border-b border-slate-200/80 bg-[#fafaf8] py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#767d89]">
            <Link href="/" className="transition-colors hover:text-[#121417]">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/categories"
              className="transition-colors hover:text-[#121417]"
            >
              Categories
            </Link>
            <span>/</span>
            <Link
              href={`/categories/${category.slug}`}
              className="transition-colors hover:text-[#121417]"
            >
              {category.name}
            </Link>
            <span>/</span>
            <span className="font-medium text-[#121417]">{sub.name}</span>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#8b6f47] uppercase">
                  {sub.code}
                </span>
                <span className="text-xs font-medium text-[#525866]">
                  {category.name}
                </span>
              </div>

              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#121417] sm:text-5xl">
                {sub.name}
              </h1>

              <p className="mt-3 font-serif-editorial text-2xl text-[#4e5562] italic">
                {sub.tagline}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#4e5562]">
                {sub.description}
              </p>

              <div className="mt-7 space-y-2.5 border-t border-slate-200/80 pt-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#767d89] uppercase">
                  Key Highlights
                </p>
                {sub.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#121417]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8b6f47]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact?category=${category.slug}&sub=${sub.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#121417] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8b6f47]"
                >
                  <span>Inquire About {sub.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/categories/${category.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase transition-colors hover:border-[#121417]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to {category.name}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f1f0ec]">
                  <Image
                    src={sub.image}
                    alt={sub.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Gallery */}
      <section className="border-b border-slate-200/80 py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8b6f47] uppercase">
                VISUAL OVERVIEW
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#121417] sm:text-3xl">
                Spaces & Environment
              </h2>
            </div>
            <p className="text-xs text-[#767d89]">
              Click any image to view full screen
            </p>
          </div>

          <GalleryLightbox
            items={sub.gallery}
            groupName={`gallery-${category.slug}-${sub.slug}`}
          />
        </div>
      </section>

      {/* Sibling Inner Categories */}
      <section className="bg-[#fafaf8] py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#767d89] uppercase">
            MORE IN {category.name.toUpperCase()}
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siblingSubs.map((other) => (
              <Link
                key={other.slug}
                href={`/categories/${category.slug}/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-[#121417]"
              >
                <div>
                  <span className="text-[10px] font-semibold text-[#8b6f47]">
                    {other.code}
                  </span>
                  <p className="mt-1 text-base font-semibold text-[#121417]">
                    {other.name}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#767d89] transition-transform group-hover:translate-x-1 group-hover:text-[#121417]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
