"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactFormClient from "@/components/ContactFormClient";
import { siteData } from "@/data/siteData";

export default function ContactDirectoryClient() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category") ?? "";
  const matchedInitial = siteData.categories.find(
    (c) => c.slug === initialCategoryParam
  );

  const [activeFilter, setActiveFilter] = useState<string>(
    matchedInitial ? matchedInitial.slug : "default"
  );
  const [formCategorySlug, setFormCategorySlug] = useState<string>(
    matchedInitial?.slug ?? siteData.categories[0].slug
  );

  const selectedDivision =
    activeFilter === "default"
      ? null
      : siteData.categories.find((c) => c.slug === activeFilter) ?? null;

  const activeContact = selectedDivision
    ? selectedDivision.contact
    : {
        eyebrow: "CENTRAL OFFICE",
        title: siteData.brand.name,
        addressLine1: siteData.brand.addressLine1,
        addressLine2: siteData.brand.addressLine2,
        phoneDisplay: siteData.brand.phoneDisplay,
        phoneHref: siteData.brand.phoneHref,
        email: siteData.brand.email,
        hours: siteData.brand.hours,
      };

  const handleFilterSelect = (slug: string) => {
    setActiveFilter(slug);
    if (slug !== "default") {
      setFormCategorySlug(slug);
    }
  };

  const handleFormCategoryChange = (nextSlug: string) => {
    setFormCategorySlug(nextSlug);
    if (activeFilter !== "default") {
      setActiveFilter(nextSlug);
    }
  };

  return (
    <>
      {/* Contact Filter Bar: Default Contact + 4 Division Filters */}
      <div className="no-scrollbar -mx-4 mb-10 flex gap-2 overflow-x-auto border-b border-slate-200/80 px-4 pb-6 sm:mx-0 sm:px-0">
        <button
          type="button"
          onClick={() => handleFilterSelect("default")}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
            activeFilter === "default"
              ? "border-[#121417] bg-[#121417] text-white"
              : "border-slate-200 bg-white text-[#4e5562] hover:border-slate-400 hover:text-[#121417]"
          }`}
        >
          <span>General Contact</span>
        </button>

        {siteData.categories.map((cat) => {
          const isActive = activeFilter === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => handleFilterSelect(cat.slug)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all ${
                isActive
                  ? "border-[#121417] bg-[#121417] text-white"
                  : "border-slate-200 bg-white text-[#4e5562] hover:border-slate-400 hover:text-[#121417]"
              }`}
            >
              <span className={isActive ? "text-[#e3cfb0]" : "text-[#8b6f47]"}>
                {cat.index}
              </span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Contact Information Column */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-slate-200/90 bg-[#fafaf8] p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8b6f47] uppercase">
              {activeContact.eyebrow}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-[#121417]">
              {activeContact.title}
            </h2>

            <ul className="mt-6 space-y-5 text-sm text-[#4e5562]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8b6f47]" />
                <span>
                  {activeContact.addressLine1}
                  <br />
                  {activeContact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#8b6f47]" />
                <a
                  href={activeContact.phoneHref}
                  className="font-medium text-[#121417] hover:text-[#8b6f47]"
                >
                  {activeContact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#8b6f47]" />
                <a
                  href={`mailto:${activeContact.email}`}
                  className="font-medium text-[#121417] hover:text-[#8b6f47]"
                >
                  {activeContact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#8b6f47]" />
                <span>{activeContact.hours}</span>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#767d89] uppercase">
              {selectedDivision
                ? `${selectedDivision.name.toUpperCase()} DIVISIONS`
                : "QUICK DIVISION LINKS"}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2.5">
              {selectedDivision
                ? selectedDivision.innerCategories.map((sub) => (
                    <Link
                      key={sub.slug}
                      href={`/categories/${selectedDivision.slug}/${sub.slug}`}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#fafaf8] px-4 py-3 text-sm transition-colors hover:border-slate-300 hover:bg-white"
                    >
                      <span className="font-medium text-[#121417]">
                        {sub.code} · {sub.name}
                      </span>
                      <span className="text-xs text-[#767d89]">View</span>
                    </Link>
                  ))
                : siteData.categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#fafaf8] px-4 py-3 text-sm transition-colors hover:border-slate-300 hover:bg-white"
                    >
                      <span className="font-medium text-[#121417]">
                        {cat.index}. {cat.name}
                      </span>
                      <span className="text-xs text-[#767d89]">
                        {cat.innerCategories.length} sub-divisions
                      </span>
                    </Link>
                  ))}
            </div>
          </div>
        </div>

        {/* Interactive Inquiry Form */}
        <div className="lg:col-span-7">
          <ContactFormClient
            controlledCategorySlug={formCategorySlug}
            onCategoryChange={handleFormCategoryChange}
            deskLabel={selectedDivision?.shortLabel}
          />
        </div>
      </div>
    </>
  );
}
