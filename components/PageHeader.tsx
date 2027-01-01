import Image from "next/image";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  title: string;
  image: string;
  imageAlt: string;
}

export default function PageHeader({
  breadcrumbs,
  title,
  image,
  imageAlt,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#1c1210]/10 bg-[#f9f8f6] py-10 sm:py-14 lg:py-16">
      {/* Subtle low-opacity background image */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center sm:px-8 lg:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#786d69]"
        >
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              {idx > 0 && <span>/</span>}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-[#1b6b40]"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#1b6b40]">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="font-serif-editorial mx-auto mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-[#1c1210] sm:text-4xl lg:text-[46px]">
          {title}
        </h1>
      </div>
    </section>
  );
}
