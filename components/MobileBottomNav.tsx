"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Home,
  Images,
  Info,
  LayoutGrid,
  PhoneCall,
} from "lucide-react";
import CategoryIcon from "@/components/CategoryIcon";
import { siteData } from "@/data/siteData";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expandedSlug, setExpandedSlug] = useState<string>(
    siteData.categories[0].slug
  );

  const isActive = (href: string) => {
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

  const toggleMainCategory = (slug: string) => {
    setExpandedSlug((prev) => (prev === slug ? "" : slug));
  };

  return (
    <>
      {/* Mobile Nested Services Sheet above Bottom Fixed Bar */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-[#1c1210]/35 backdrop-blur-[2px]"
          />

          <div className="absolute inset-x-0 bottom-[64px] max-h-[72vh] overflow-y-auto border-t border-[#1c1210]/10 bg-white shadow-[0_-20px_50px_-12px_rgba(28,18,16,0.2)]">
            <div className="container mx-auto px-4 py-4 sm:px-8">
              <div className="flex items-center justify-between border-b border-[#1c1210]/8 pb-3">
                <p className="text-xs font-semibold text-[#e06b2b]">
                  Services &amp; Divisions
                </p>
                <Link
                  href="/services"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1b6b40] hover:text-[#e06b2b]"
                >
                  <span>All Services</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-3 space-y-2">
                {siteData.categories.map((cat) => {
                  const isExpanded = expandedSlug === cat.slug;
                  return (
                    <div
                      key={cat.slug}
                      className="overflow-hidden rounded-2xl border border-[#1c1210]/10 bg-[#f9f8f6]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleMainCategory(cat.slug)}
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-white"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eaf4ee] text-[#1b6b40]">
                            <CategoryIcon name={cat.icon} className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-sm font-semibold text-[#1c1210]">
                            {cat.name}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 text-[#4a403d] transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#e06b2b]" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="border-t border-[#1c1210]/8 bg-white px-3 py-2.5">
                          <div className="space-y-1">
                            {cat.innerCategories.map((sub) => (
                              <Link
                                key={sub.slug}
                                href={`/services/${cat.slug}/${sub.slug}`}
                                onClick={() => setDrawerOpen(false)}
                                className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-[#1c1210] transition-colors hover:bg-[#f9f8f6]"
                              >
                                <span>{sub.name}</span>
                                <ArrowRight className="h-3.5 w-3.5 text-[#786d69]" />
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2 border-t border-[#1c1210]/8 pt-2">
                            <Link
                              href={`/services/${cat.slug}`}
                              onClick={() => setDrawerOpen(false)}
                              className="flex items-center justify-between px-3 py-1.5 text-xs font-semibold text-[#1b6b40]"
                            >
                              <span>Open {cat.name} Overview</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fixed Bottom Bar at bottom-0 on Mobile */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#1c1210]/10 bg-white/95 shadow-[0_-6px_24px_rgba(28,18,16,0.08)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid h-16 grid-cols-5 items-center px-1 sm:px-6">
          <Link
            href="/"
            onClick={() => setDrawerOpen(false)}
            className="flex flex-col items-center justify-center gap-1 py-1"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                isActive("/") && !drawerOpen
                  ? "bg-[#1b6b40] text-white"
                  : "text-[#4a403d]"
              }`}
            >
              <Home className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <span
              className={`text-[10px] font-semibold ${
                isActive("/") && !drawerOpen
                  ? "text-[#1b6b40]"
                  : "text-[#4a403d]"
              }`}
            >
              Home
            </span>
          </Link>

          <Link
            href="/about"
            onClick={() => setDrawerOpen(false)}
            className="flex flex-col items-center justify-center gap-1 py-1"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                isActive("/about") && !drawerOpen
                  ? "bg-[#1b6b40] text-white"
                  : "text-[#4a403d]"
              }`}
            >
              <Info className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <span
              className={`text-[10px] font-semibold ${
                isActive("/about") && !drawerOpen
                  ? "text-[#1b6b40]"
                  : "text-[#4a403d]"
              }`}
            >
              About
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            className="flex cursor-pointer flex-col items-center justify-center gap-1 py-1"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                drawerOpen || isActive("/services")
                  ? "bg-[#1b6b40] text-white"
                  : "text-[#4a403d]"
              }`}
            >
              <LayoutGrid className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <span
              className={`inline-flex items-center gap-0.5 text-[10px] font-semibold ${
                drawerOpen || isActive("/services")
                  ? "text-[#1b6b40]"
                  : "text-[#4a403d]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-2.5 w-2.5 transition-transform ${
                  drawerOpen ? "rotate-180 text-[#e06b2b]" : ""
                }`}
              />
            </span>
          </button>

          <Link
            href="/gallery"
            onClick={() => setDrawerOpen(false)}
            className="flex flex-col items-center justify-center gap-1 py-1"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                isActive("/gallery") && !drawerOpen
                  ? "bg-[#1b6b40] text-white"
                  : "text-[#4a403d]"
              }`}
            >
              <Images className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <span
              className={`text-[10px] font-semibold ${
                isActive("/gallery") && !drawerOpen
                  ? "text-[#1b6b40]"
                  : "text-[#4a403d]"
              }`}
            >
              Gallery
            </span>
          </Link>

          <Link
            href="/contact"
            onClick={() => setDrawerOpen(false)}
            className="flex flex-col items-center justify-center gap-1 py-1"
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                isActive("/contact") && !drawerOpen
                  ? "bg-[#1b6b40] text-white"
                  : "text-[#4a403d]"
              }`}
            >
              <PhoneCall className="h-4 w-4" strokeWidth={1.9} />
            </span>
            <span
              className={`text-[10px] font-semibold ${
                isActive("/contact") && !drawerOpen
                  ? "text-[#1b6b40]"
                  : "text-[#4a403d]"
              }`}
            >
              Contact
            </span>
          </Link>
        </div>
      </nav>
    </>
  );
}
