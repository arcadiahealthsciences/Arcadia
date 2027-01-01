"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactFormClient from "@/components/ContactFormClient";
import { siteData } from "@/data/siteData";

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Arcadia+Castle+Potta+Ashramam+Road+Chalakudy+Kerala";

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
        eyebrow: "Central Campus Desk",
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

  const mapQuery = encodeURIComponent(
    `${activeContact.title}, ${activeContact.addressLine1}, ${activeContact.addressLine2}`
  );
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=m&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="space-y-12">
      {/* Dynamic Contact Filter Bar: General Desk + Main Categories */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto border-b border-[#1c1210]/10 px-4 pb-6 sm:mx-0 sm:px-0">
        <button
          type="button"
          onClick={() => handleFilterSelect("default")}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all ${
            activeFilter === "default"
              ? "border-[#1b6b40] bg-[#1b6b40] text-white"
              : "border-[#1c1210]/15 bg-white text-[#4a403d] hover:border-[#1b6b40] hover:text-[#1c1210]"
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
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all ${
                isActive
                  ? "border-[#1b6b40] bg-[#1b6b40] text-white"
                  : "border-[#1c1210]/15 bg-white text-[#4a403d] hover:border-[#1b6b40] hover:text-[#1c1210]"
              }`}
            >
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* 50/50 Split: Sticky Left Dynamic Contact Data + Right Dynamic Form */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-[#1c1210]/10 bg-[#f9f8f6] p-6 sm:p-8 lg:p-10">
            <h2 className="font-serif-editorial text-3xl font-semibold text-[#1c1210]">
              {activeContact.title}
            </h2>

            <ul className="mt-7 space-y-5 border-t border-[#1c1210]/10 pt-6 text-sm text-[#4a403d]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1b6b40]" />
                <span>
                  {activeContact.addressLine1}
                  <br />
                  {activeContact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#1b6b40]" />
                <a
                  href={activeContact.phoneHref}
                  className="font-semibold text-[#1c1210] transition-colors hover:text-[#1b6b40]"
                >
                  {activeContact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#1b6b40]" />
                <a
                  href={`mailto:${activeContact.email}`}
                  className="font-semibold text-[#1c1210] transition-colors hover:text-[#1b6b40]"
                >
                  {activeContact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#1b6b40]" />
                <span>{activeContact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div>
          <ContactFormClient
            controlledCategorySlug={formCategorySlug}
            onCategoryChange={handleFormCategoryChange}
            deskLabel={selectedDivision?.shortLabel}
          />
        </div>
      </div>

      {/* Embedded Map Below */}
      <div className="overflow-hidden rounded-3xl border border-[#1c1210]/10 bg-[#f9f8f6]">
        <div className="flex flex-col justify-between gap-3 border-b border-[#1c1210]/10 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <h2 className="font-serif-editorial text-2xl font-semibold text-[#1c1210]">
            Find Us in Chalakudy
          </h2>

          <a
            href={GOOGLE_MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#1c1210]/15 bg-white px-4 py-2 text-xs font-semibold text-[#1b6b40] transition-colors hover:border-[#1b6b40] hover:bg-[#1b6b40] hover:text-white"
          >
            <span>Open in Google Maps</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="relative h-[340px] w-full bg-[#f1efeb] sm:h-[420px]">
          <iframe
            title={`${activeContact.title} Location Map`}
            src={googleMapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
