import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="border-t border-[#1c1210]/10 bg-[#f9f8f6] pb-10 text-[#1c1210] lg:pb-0">
      <div className="container mx-auto px-4 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="col-span-2 md:col-span-1 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 leading-none">
              <span className="relative h-11 w-11 overflow-hidden rounded-full border border-[#1c1210]/15 bg-white">
                <Image
                  src={siteData.brand.logo}
                  alt={siteData.brand.shortName}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <span className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-[#1c1210]">
                  {siteData.brand.name}
                </span>
                <span className="mt-0.5 text-xs font-semibold text-[#e06b2b]">
                  {siteData.brand.descriptor}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#4a403d]">
              {siteData.brand.tagline}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 border-b border-[#1b6b40] pb-1 text-xs font-semibold text-[#1b6b40] transition-colors hover:border-[#134e2e] hover:text-[#134e2e]"
            >
              <span>Schedule a Visit</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-semibold text-[#e06b2b]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteData.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#4a403d] transition-colors hover:text-[#1b6b40]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[#4a403d] transition-colors hover:text-[#1b6b40]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#e06b2b]">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteData.categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/services/${cat.slug}`}
                    className="text-[#4a403d] transition-colors hover:text-[#1b6b40]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <h3 className="text-xs font-semibold text-[#e06b2b]">
              Campus Desk
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#4a403d]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1b6b40]" />
                <span>
                  {siteData.brand.addressLine1}
                  <br />
                  {siteData.brand.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#1b6b40]" />
                <a
                  href={siteData.brand.phoneHref}
                  className="font-medium transition-colors hover:text-[#1b6b40]"
                >
                  {siteData.brand.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#1b6b40]" />
                <a
                  href={`mailto:${siteData.brand.email}`}
                  className="transition-colors hover:text-[#1b6b40]"
                >
                  {siteData.brand.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#1c1210]/10 pt-6 text-center text-xs text-[#786d69] sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Arcadia Castle. All rights reserved.</p>
          <p>
            Designed and Developed by{" "}
            <a
              href="https://www.zywebs.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1b6b40] transition-colors hover:text-[#e06b2b]"
            >
              Zywebs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
