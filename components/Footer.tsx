import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-[#fafaf8] pb-20 text-[#121417] lg:pb-0">
      <div className="container mx-auto px-4 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col leading-none">
              <span className="text-base font-bold tracking-[0.24em] text-[#121417] uppercase">
                {siteData.brand.name}
              </span>
              <span className="mt-1.5 text-[10px] font-medium tracking-[0.24em] text-[#8b6f47] uppercase">
                {siteData.brand.descriptor}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#4e5562]">
              {siteData.brand.tagline}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 border-b border-[#121417] pb-1 text-xs font-semibold tracking-[0.16em] text-[#121417] uppercase transition-colors hover:border-[#8b6f47] hover:text-[#8b6f47]"
            >
              <span>Schedule a Conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#767d89] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteData.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#4e5562] transition-colors hover:text-[#121417]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[#4e5562] transition-colors hover:text-[#121417]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#767d89] uppercase">
              Categories
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteData.categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="inline-flex items-center gap-2 text-[#4e5562] transition-colors hover:text-[#121417]"
                  >
                    <span className="text-[11px] font-semibold text-[#8b6f47]">
                      {cat.index}
                    </span>
                    <span>{cat.name}</span>
                    <span className="text-xs text-[#767d89]">
                      ({cat.innerCategories.length})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#767d89] uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#4e5562]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8b6f47]" />
                <span>
                  {siteData.brand.addressLine1}, {siteData.brand.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#8b6f47]" />
                <a
                  href={siteData.brand.phoneHref}
                  className="transition-colors hover:text-[#121417]"
                >
                  {siteData.brand.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#8b6f47]" />
                <a
                  href={`mailto:${siteData.brand.email}`}
                  className="transition-colors hover:text-[#121417]"
                >
                  {siteData.brand.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-[#767d89] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Arcadia Castle. All rights reserved.</p>
          <p>{siteData.brand.hours}</p>
        </div>
      </div>
    </footer>
  );
}
