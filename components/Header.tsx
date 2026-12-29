"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function Header() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeCategorySlug, setActiveCategorySlug] = useState<string>(
    siteData.categories[0].slug
  );
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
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

  const activeCategory =
    siteData.categories.find((c) => c.slug === activeCategorySlug) ??
    siteData.categories[0];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* MOBILE HEADER (< lg): Logo left + Book Now right */}
      <div className="lg:hidden">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
          <Link
            href="/"
            className="flex flex-col leading-none"
            aria-label={siteData.brand.shortName}
          >
            <span className="text-[14px] font-bold tracking-[0.22em] text-[#121417] uppercase sm:text-sm">
              {siteData.brand.name}
            </span>
            <span className="mt-1 text-[7px] lg:text-[9px] font-medium tracking-[0.2em] text-[#8b6f47] uppercase">
              {siteData.brand.descriptor}
            </span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#121417] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8b6f47]"
          >
            <span>Book Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* DESKTOP HEADER (>= lg): Single Row with Home, About Us, Categories (2-level dropdown), Contact Us + Book Now */}
      <div className="hidden lg:block">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group flex flex-col leading-none"
            aria-label={siteData.brand.shortName}
          >
            <span className="text-base font-bold tracking-[0.24em] text-[#121417] uppercase transition-colors group-hover:text-[#8b6f47]">
              {siteData.brand.name}
            </span>
            <span className="mt-1.5 text-[10px] font-medium tracking-[0.24em] text-[#767d89] uppercase">
              {siteData.brand.descriptor}
            </span>
          </Link>

          <nav
            aria-label="Desktop Primary Navigation"
            className="flex items-center gap-9"
          >
            <Link
              href="/"
              className={`relative py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                isRouteActive("/")
                  ? "text-[#121417]"
                  : "text-[#525866] hover:text-[#121417]"
              }`}
            >
              Home
              {isRouteActive("/") && (
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#121417]" />
              )}
            </Link>

            <Link
              href="/about"
              className={`relative py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                isRouteActive("/about")
                  ? "text-[#121417]"
                  : "text-[#525866] hover:text-[#121417]"
              }`}
            >
              About Us
              {isRouteActive("/about") && (
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#121417]" />
              )}
            </Link>

            {/* Categories Trigger + Multi-level Nested Dropdown */}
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
                className={`relative inline-flex cursor-pointer items-center gap-1.5 py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                  isRouteActive("/categories") || dropdownOpen
                    ? "text-[#121417]"
                    : "text-[#525866] hover:text-[#121417]"
                }`}
              >
                <span>Categories</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
                {isRouteActive("/categories") && (
                  <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#121417]" />
                )}
              </button>

              {dropdownOpen && (
                <div className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-2.5">
                  <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_56px_-14px_rgba(18,20,23,0.16)]">
                    <div className="flex items-center justify-between border-b border-slate-100 bg-[#fafaf8] px-4 py-2.5">
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-[#767d89] uppercase">
                        4 Main Categories · Sub-Divisions
                      </span>
                      <Link
                        href="/categories"
                        onClick={() => setDropdownOpen(false)}
                        className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.16em] text-[#8b6f47] uppercase hover:text-[#121417]"
                      >
                        <span>All Categories</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-12">
                      {/* Level 1: 4 Main Categories */}
                      <div className="col-span-6 border-r border-slate-100 p-2.5">
                        <p className="px-2.5 pb-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#767d89] uppercase">
                          Main Divisions
                        </p>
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
                                <button
                                  type="button"
                                  onClick={() =>
                                    setActiveCategorySlug(cat.slug)
                                  }
                                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                                    isSelected
                                      ? "bg-[#121417] text-white"
                                      : "text-[#121417] hover:bg-[#f7f7f5]"
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <span
                                      className={`text-[10px] font-semibold ${
                                        isSelected
                                          ? "text-[#e3cfb0]"
                                          : "text-[#8b6f47]"
                                      }`}
                                    >
                                      {cat.index}
                                    </span>
                                    <span className="text-sm font-semibold">
                                      {cat.name}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <span
                                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                                        isSelected
                                          ? "bg-white/15 text-white"
                                          : "bg-[#f3f3f0] text-[#525866]"
                                      }`}
                                    >
                                      {cat.innerCategories.length}
                                    </span>
                                    <ChevronRight
                                      className={`h-3.5 w-3.5 ${
                                        isSelected
                                          ? "text-white"
                                          : "text-[#767d89]"
                                      }`}
                                    />
                                  </div>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Level 2: Sub-Dropdown for Active Category */}
                      <div className="col-span-6 bg-[#fcfcfb] p-3">
                        <div className="flex items-center justify-between px-2 pb-2">
                          <span className="text-[10px] font-semibold tracking-[0.18em] text-[#8b6f47] uppercase">
                            {activeCategory.name}
                          </span>
                          <Link
                            href={`/categories/${activeCategory.slug}`}
                            onClick={() => setDropdownOpen(false)}
                            className="text-[10px] font-semibold tracking-[0.14em] text-[#121417] uppercase underline-offset-4 hover:underline"
                          >
                            View Division
                          </Link>
                        </div>

                        <div className="space-y-1">
                          {activeCategory.innerCategories.map((sub) => (
                            <Link
                              key={sub.slug}
                              href={`/categories/${activeCategory.slug}/${sub.slug}`}
                              onClick={() => setDropdownOpen(false)}
                              className="group flex items-start justify-between rounded-xl px-2.5 py-2 transition-colors hover:bg-white hover:shadow-xs"
                            >
                              <div>
                                <p className="text-xs font-semibold text-[#121417] group-hover:text-[#8b6f47]">
                                  {sub.name}
                                </p>
                                <p className="mt-0.5 line-clamp-1 text-[11px] text-[#525866]">
                                  {sub.tagline}
                                </p>
                              </div>
                              <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#767d89] transition-transform group-hover:translate-x-0.5 group-hover:text-[#121417]" />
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
              className={`relative py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                isRouteActive("/gallery")
                  ? "text-[#121417]"
                  : "text-[#525866] hover:text-[#121417]"
              }`}
            >
              Gallery
              {isRouteActive("/gallery") && (
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#121417]" />
              )}
            </Link>

            <Link
              href="/contact"
              className={`relative py-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                isRouteActive("/contact")
                  ? "text-[#121417]"
                  : "text-[#525866] hover:text-[#121417]"
              }`}
            >
              Contact Us
              {isRouteActive("/contact") && (
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#121417]" />
              )}
            </Link>
          </nav>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#121417] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-all hover:bg-[#8b6f47]"
          >
            <span>Book Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
