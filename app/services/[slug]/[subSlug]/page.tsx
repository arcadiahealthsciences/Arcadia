import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import CategoryIcon from "@/components/CategoryIcon";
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
    return { title: "Service Not Found" };
  }
  return {
    title: `${sub.name} — ${category.name}`,
    description: sub.summary,
  };
}

export default async function InnerServicePage({ params }: PageProps) {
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
      <section className="border-b border-[#1c1210]/10 bg-[#f9f8f6] py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#786d69]">
            <Link href="/" className="transition-colors hover:text-[#1c1210]">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/services"
              className="transition-colors hover:text-[#1c1210]"
            >
              Services
            </Link>
            <span>/</span>
            <Link
              href={`/services/${category.slug}`}
              className="transition-colors hover:text-[#1c1210]"
            >
              {category.name}
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#1c1210]">{sub.name}</span>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h1 className="font-serif-editorial text-4xl font-semibold tracking-tight text-[#1c1210] sm:text-5xl">
                {sub.name}
              </h1>

              <p className="mt-3 font-serif-editorial text-2xl text-[#1b6b40] italic">
                {sub.tagline}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#4a403d]">
                {sub.description}
              </p>

              <div className="mt-7 space-y-2.5 border-t border-[#1c1210]/10 pt-6">
                <p className="text-xs font-semibold text-[#786d69]">
                  Key Offerings
                </p>
                {sub.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#1c1210]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1b6b40]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact?category=${category.slug}&sub=${sub.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1b6b40] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#134e2e]"
                >
                  <span>Inquire About {sub.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/services/${category.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1c1210]/25 bg-white px-5 py-3 text-xs font-semibold text-[#1c1210] transition-colors hover:border-[#1c1210]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to {category.name}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#1c1210]/10 bg-white p-2.5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#f1efeb]">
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

      {/* Optional Video Showcase */}
      {sub.video && (
        <section className="border-b border-[#1c1210]/10 bg-white py-14 sm:py-16">
          <div className="container mx-auto px-4 sm:px-8 lg:px-12">
            <h2 className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#1c1210] sm:text-3xl">
              {sub.video.caption}
            </h2>
            <div className="mt-6 overflow-hidden rounded-3xl border border-[#1c1210]/15 bg-[#1c1210]">
              <video
                src={sub.video.src}
                poster={sub.video.poster}
                controls
                playsInline
                className="max-h-[460px] w-full object-contain"
              />
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Gallery */}
      <section className="border-b border-[#1c1210]/10 py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#1c1210] sm:text-3xl">
              {sub.name} Spaces
            </h2>
            <p className="text-xs text-[#786d69]">
              Click any photo to view full screen
            </p>
          </div>

          <GalleryLightbox
            items={sub.gallery}
            groupName={`gallery-${category.slug}-${sub.slug}`}
          />
        </div>
      </section>

      {/* Sibling Inner Categories */}
      <section className="bg-[#f9f8f6] py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <p className="text-xs font-semibold text-[#786d69]">
            More in {category.name}
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siblingSubs.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${category.slug}/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#1c1210]/10 bg-white p-5 transition-colors hover:border-[#1b6b40]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eaf4ee] text-[#1b6b40] transition-colors group-hover:bg-[#1b6b40] group-hover:text-white">
                    <CategoryIcon name={other.icon} className="h-4 w-4" />
                  </span>
                  <p className="text-base font-semibold text-[#1c1210]">
                    {other.name}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#786d69] transition-transform group-hover:translate-x-1 group-hover:text-[#1b6b40]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
