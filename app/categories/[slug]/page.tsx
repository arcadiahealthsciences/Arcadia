import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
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
    return { title: "Category Not Found" };
  }
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const category = siteData.categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const otherCategories = siteData.categories.filter(
    (c) => c.slug !== category.slug
  );

  return (
    <div className="bg-white">
      {/* Division Hero */}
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
            <span className="font-medium text-[#121417]">{category.name}</span>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#8b6f47] uppercase">
                  Division {category.index}
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-[#525866]">
                  {category.innerCategories.length} Inner Categories
                </span>
              </div>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#121417] sm:text-5xl">
                {category.name}
              </h1>

              <p className="mt-3 font-serif-editorial text-2xl text-[#4e5562] italic">
                {category.tagline}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#4e5562]">
                {category.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/contact?category=${category.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#121417] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8b6f47]"
                >
                  <span>Inquire About {category.shortLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/categories"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase transition-colors hover:border-[#121417]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Categories</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2.5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#f1f0ec]">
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

      {/* Inner Categories List */}
      <section className="border-b border-slate-200/80 py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8b6f47] uppercase">
                INNER CATEGORIES
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#121417]">
                {category.innerCategories.length} Practices within {category.name}
              </h2>
            </div>
            <p className="text-sm text-[#525866]">
              Select any sub-division to explore programs, highlights, and gallery.
            </p>
          </div>

          <div
            className={`mt-10 grid grid-cols-1 gap-8 ${
              category.innerCategories.length === 4
                ? "md:grid-cols-2"
                : "md:grid-cols-2"
            }`}
          >
            {category.innerCategories.map((sub) => (
              <article
                key={sub.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all hover:border-slate-300 hover:shadow-[0_18px_42px_-20px_rgba(18,20,23,0.14)]"
              >
                <Link
                  href={`/categories/${category.slug}/${sub.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#f5f5f3]"
                >
                  <Image
                    src={sub.image}
                    alt={sub.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#121417] uppercase">
                    {sub.code}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <Link href={`/categories/${category.slug}/${sub.slug}`}>
                      <h3 className="text-2xl font-semibold text-[#121417] transition-colors group-hover:text-[#8b6f47]">
                        {sub.name}
                      </h3>
                    </Link>
                    <p className="mt-1 text-xs font-medium text-[#8b6f47]">
                      {sub.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4e5562]">
                      {sub.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {sub.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[#4e5562]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8b6f47]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      href={`/categories/${category.slug}/${sub.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-[#121417] uppercase transition-colors hover:text-[#8b6f47]"
                    >
                      <span>View Full Details</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <Link
                      href={`/contact?category=${category.slug}&sub=${sub.slug}`}
                      className="text-xs font-medium text-[#525866] underline-offset-4 hover:text-[#121417] hover:underline"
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

      {/* Other Divisions */}
      <section className="bg-[#fafaf8] py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#767d89] uppercase">
            EXPLORE OTHER DIVISIONS
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherCategories.map((other) => (
              <Link
                key={other.slug}
                href={`/categories/${other.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-colors hover:border-[#121417]"
              >
                <div>
                  <span className="text-[10px] font-semibold text-[#8b6f47]">
                    {other.index} · {other.innerCategories.length} Inner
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
