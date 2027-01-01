"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import CategoryIcon from "@/components/CategoryIcon";
import { siteData } from "@/data/siteData";

export default function Header() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>(
    siteData.categories[0].slug
  );
  const [mobileVisible, setMobileVisible] = useState(true);
  const lastScrollY = useRef(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/services") {
      return (
        pathname === "/services" ||
        pathname.startsWith("/services/") ||
        pathname === "/categories" ||
        pathname.startsWith("/categories/")
      );
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 48) {
        setMobileVisible(true);
      } else if (currentY < lastScrollY.current - 6) {
        setMobileVisible(true);
      } else if (currentY > lastScrollY.current + 6) {
        setMobileVisible(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeCategory =
    siteData.categories.find((c) => c.slug === activeCategorySlug) ??
    siteData.categories[0];

  return (
    <>
      {/* Mobile Header (< lg) */}
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b border-[#1c1210]/10 bg-white/95 backdrop-blur-md transition-transform duration-300 lg:hidden ${
          mobileVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 leading-none"
            aria-label={siteData.brand.shortName}
          >
            <span className="relative h-9 w-9 overflow-hidden rounded-full border border-[#1c1210]/15 bg-white">
              <Image
                src={siteData.brand.logo}
                alt={siteData.brand.shortName}
                fill
                sizes="36px"
                className="object-cover"
              />
            </span>
            <span className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-[#1c1210]">
                {siteData.brand.name}
              </span>
              {/* <span className="mt-0.5 text-[10px] font-semibold text-[#e06b2b]">
                {siteData.brand.descriptor}
              </span> */}
            </span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1b6b40] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#134e2e]"
          >
            <span>Book Visit</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Desktop Header (>= lg) */}
      <header className="sticky top-0 z-50 hidden border-b border-[#1c1210]/10 bg-white/95 backdrop-blur-md lg:block">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group flex items-center gap-3 leading-none"
            aria-label={siteData.brand.shortName}
          >
            <span className="relative h-11 w-11 overflow-hidden rounded-full border border-[#1c1210]/15 bg-white transition-colors group-hover:border-[#1b6b40]">
              <Image
                src={siteData.brand.logo}
                alt={siteData.brand.shortName}
                fill
                sizes="44px"
                className="object-cover"
              />
            </span>
            <span className="flex flex-col">
              <span className="text-[19px] font-bold tracking-tight text-[#1c1210] transition-colors group-hover:text-[#1b6b40]">
                {siteData.brand.name}
              </span>
              {/* <span className="mt-0.5 text-[11px] font-semibold text-[#e06b2b]">
                {siteData.brand.descriptor}
              </span> */}
            </span>
          </Link>

          <nav
            aria-label="Desktop Primary Navigation"
            className="flex items-center gap-8"
          >
            <Link
              href="/"
              className={`relative py-2 text-sm font-medium transition-colors ${
                isRouteActive("/")
                  ? "font-semibold text-[#1b6b40]"
                  : "text-[#4a403d] hover:text-[#1c1210]"
              }`}
            >
              Home
              {isRouteActive("/") && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#1b6b40]" />
              )}
            </Link>

            <Link
              href="/about"
              className={`relative py-2 text-sm font-medium transition-colors ${
                isRouteActive("/about")
                  ? "font-semibold text-[#1b6b40]"
                  : "text-[#4a403d] hover:text-[#1c1210]"
              }`}
            >
              About Us
              {isRouteActive("/about") && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#1b6b40]" />
              )}
            </Link>

            {/* Services Nested Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                className={`relative inline-flex cursor-pointer items-center gap-1.5 py-2 text-sm font-medium transition-colors ${
                  isRouteActive("/services") || dropdownOpen
                    ? "font-semibold text-[#1b6b40]"
                    : "text-[#4a403d] hover:text-[#1c1210]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180 text-[#1b6b40]" : ""
                  }`}
                />
                {isRouteActive("/services") && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#1b6b40]" />
                )}
              </button>

              {dropdownOpen && (
                <div className="absolute left-1/2 top-full w-[600px] -translate-x-1/2 pt-3">
                  <div className="overflow-hidden rounded-2xl border border-[#1c1210]/12 bg-white shadow-[0_24px_56px_-14px_rgba(28,18,16,0.18)]">
                    <div className="flex items-center justify-between border-b border-[#1c1210]/8 bg-[#f9f8f6] px-5 py-3">
                      <span className="text-xs font-semibold text-[#e06b2b]">
                        Divisions &amp; Specialized Practices
                      </span>
                      <Link
                        href="/services"
                        onClick={() => setDropdownOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1b6b40] transition-colors hover:text-[#134e2e]"
                      >
                        <span>View All Services</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-12">
                      {/* Level 1: Main Categories */}
                      <div className="col-span-6 border-r border-[#1c1210]/8 p-3">
                        <div className="space-y-1">
                          {siteData.categories.map((cat) => {
                            const isSelected = cat.slug === activeCategory.slug;
                            return (
                              <div
                                key={cat.slug}
                                onMouseEnter={() =>
                                  setActiveCategorySlug(cat.slug)
                                }
                              >
                                <Link
                                  href={`/services/${cat.slug}`}
                                  onClick={() => setDropdownOpen(false)}
                                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                                    isSelected
                                      ? "bg-[#1b6b40] text-white"
                                      : "text-[#1c1210] hover:bg-[#f9f8f6]"
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <span
                                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                                        isSelected
                                          ? "bg-white/15 text-white"
                                          : "bg-[#eaf4ee] text-[#1b6b40]"
                                      }`}
                                    >
                                      <CategoryIcon
                                        name={cat.icon}
                                        className="h-3.5 w-3.5"
                                      />
                                    </span>
                                    <span className="text-sm font-semibold">
                                      {cat.name}
                                    </span>
                                  </div>
                                  <ChevronRight
                                    className={`h-3.5 w-3.5 ${
                                      isSelected
                                        ? "text-white/85"
                                        : "text-[#786d69]"
                                    }`}
                                  />
                                </Link>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Level 2: Inner Categories */}
                      <div className="col-span-6 bg-[#f9f8f6]/75 p-3.5">
                        <div className="flex items-center justify-between px-2 pb-2">
                          <span className="text-xs font-semibold text-[#e06b2b]">
                            {activeCategory.name}
                          </span>
                          <Link
                            href={`/services/${activeCategory.slug}`}
                            onClick={() => setDropdownOpen(false)}
                            className="text-xs font-medium text-[#1b6b40] underline-offset-4 hover:underline"
                          >
                            Overview
                          </Link>
                        </div>

                        <div className="space-y-1">
                          {activeCategory.innerCategories.map((sub) => (
                            <Link
                              key={sub.slug}
                              href={`/services/${activeCategory.slug}/${sub.slug}`}
                              onClick={() => setDropdownOpen(false)}
                              className="group flex items-start justify-between rounded-xl px-2.5 py-2 transition-colors hover:bg-white hover:shadow-xs"
                            >
                              <div>
                                <p className="text-xs font-semibold text-[#1c1210] group-hover:text-[#1b6b40]">
                                  {sub.name}
                                </p>
                                <p className="mt-0.5 line-clamp-1 text-[11px] text-[#786d69]">
                                  {sub.tagline}
                                </p>
                              </div>
                              <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#786d69] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1b6b40]" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/gallery"
              className={`relative py-2 text-sm font-medium transition-colors ${
                isRouteActive("/gallery")
                  ? "font-semibold text-[#1b6b40]"
                  : "text-[#4a403d] hover:text-[#1c1210]"
              }`}
            >
              Gallery
              {isRouteActive("/gallery") && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#1b6b40]" />
              )}
            </Link>

            <Link
              href="/contact"
              className={`relative py-2 text-sm font-medium transition-colors ${
                isRouteActive("/contact")
                  ? "font-semibold text-[#1b6b40]"
                  : "text-[#4a403d] hover:text-[#1c1210]"
              }`}
            >
              Contact Us
              {isRouteActive("/contact") && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#1b6b40]" />
              )}
            </Link>
          </nav>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#1b6b40] px-6 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#134e2e]"
          >
            <span>Book a Visit</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>
    </>
  );
}
