import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import CategoryIcon from "@/components/CategoryIcon";
import GalleryLightbox from "@/components/GalleryLightbox";
import { siteData } from "@/data/siteData";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return siteData.categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = siteData.categories.find((c) => c.slug === slug);
  if (!category) {
    return { title: "Service Not Found" };
  }
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function ServiceDivisionPage({ params }: PageProps) {
  const { slug } = await params;
  const category = siteData.categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const otherCategories = siteData.categories.filter(
    (c) => c.slug !== category.slug
  );

  const seenImages = new Set<string>();
  const divisionGallery: { image: string; caption: string }[] = [];
  for (const sub of category.innerCategories) {
    for (const item of sub.gallery) {
      if (seenImages.has(item.image)) continue;
      seenImages.add(item.image);
      divisionGallery.push({
        image: item.image,
        caption: `${sub.name} — ${item.caption}`,
      });
    }
  }

  return (
    <div className="bg-white">
      {/* Division Hero */}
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
            <span className="font-semibold text-[#1c1210]">{category.name}</span>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h1 className="font-serif-editorial text-4xl font-semibold tracking-tight text-[#1c1210] sm:text-5xl">
                {category.name}
              </h1>

              <p className="mt-3 font-serif-editorial text-2xl text-[#1b6b40] italic">
                {category.tagline}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#4a403d]">
                {category.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact?category=${category.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1b6b40] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#134e2e]"
                >
                  <span>Inquire About {category.shortLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#1c1210]/25 bg-white px-5 py-3 text-xs font-semibold text-[#1c1210] transition-colors hover:border-[#1c1210]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Services</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#1c1210]/10 bg-white p-2.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#f1efeb]">
                  <Image
                    src={category.image}
                    alt={category.alt}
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

      {/* Inner Services List */}
      <section className="border-b border-[#1c1210]/10 py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1c1210]/8 pb-7 sm:flex-row sm:items-end">
            <h2 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#1c1210]">
              Practices in {category.name}
            </h2>
            <p className="text-sm text-[#4a403d]">
              Select any practice to view full details, highlights, and gallery.
            </p>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 gap-8 ${
              category.innerCategories.length === 3
                ? "md:grid-cols-3"
                : "md:grid-cols-2"
            }`}
          >
            {category.innerCategories.map((sub) => (
              <article
                key={sub.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#1c1210]/10 bg-white transition-all hover:border-[#e06b2b]/50 hover:shadow-[0_18px_42px_-20px_rgba(28,18,16,0.16)]"
              >
                <Link
                  href={`/services/${category.slug}/${sub.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#f1efeb]"
                >
                  <Image
                    src={sub.image}
                    alt={sub.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <Link href={`/services/${category.slug}/${sub.slug}`}>
                      <h3 className="font-serif-editorial text-2xl font-semibold text-[#1c1210] transition-colors group-hover:text-[#1b6b40]">
                        {sub.name}
                      </h3>
                    </Link>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4a403d]">
                      {sub.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#1c1210]/8 pt-4">
                      {sub.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#4a403d]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1b6b40]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#1c1210]/8 pt-4">
                    <Link
                      href={`/services/${category.slug}/${sub.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#1c1210] transition-colors hover:text-[#1b6b40]"
                    >
                      <span>View Full Details</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <Link
                      href={`/contact?category=${category.slug}&sub=${sub.slug}`}
                      className="text-xs font-semibold text-[#1b6b40] underline-offset-4 hover:underline"
                    >
                      Inquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Division Gallery */}
      <section className="border-b border-[#1c1210]/10 bg-[#f9f8f6] py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="font-serif-editorial text-2xl font-semibold tracking-tight text-[#1c1210] sm:text-3xl">
              Moments &amp; Facilities
            </h2>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b6b40] transition-colors hover:text-[#134e2e]"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <GalleryLightbox
            items={divisionGallery}
            groupName={`division-gallery-${category.slug}`}
          />
        </div>
      </section>

      {/* Other Divisions */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <p className="text-xs font-semibold text-[#786d69]">
            Explore Other Divisions
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#1c1210]/10 bg-[#f9f8f6] p-5 transition-colors hover:border-[#1b6b40] hover:bg-white"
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
