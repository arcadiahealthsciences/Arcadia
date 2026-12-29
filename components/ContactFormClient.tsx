"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteData } from "@/data/siteData";

interface ContactFormClientProps {
  controlledCategorySlug?: string;
  onCategoryChange?: (slug: string) => void;
  deskLabel?: string;
}

export default function ContactFormClient({
  controlledCategorySlug,
  onCategoryChange,
  deskLabel,
}: ContactFormClientProps) {
  const searchParams = useSearchParams();
  const initialCategorySlug = searchParams.get("category") ?? "";
  const initialSubSlug = searchParams.get("sub") ?? "";

  const matchedCategory = siteData.categories.find(
    (c) => c.slug === initialCategorySlug
  );
  const initialSubValid = matchedCategory?.innerCategories.some(
    (s) => s.slug === initialSubSlug
  )
    ? initialSubSlug
    : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [internalCategorySlug, setInternalCategorySlug] = useState(
    matchedCategory?.slug ?? siteData.categories[0].slug
  );
  const [subSlug, setSubSlug] = useState(initialSubValid);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const categorySlug = controlledCategorySlug ?? internalCategorySlug;

  const activeCategory =
    siteData.categories.find((c) => c.slug === categorySlug) ??
    siteData.categories[0];

  const handleCategoryChange = (nextSlug: string) => {
    if (onCategoryChange) {
      onCategoryChange(nextSlug);
    } else {
      setInternalCategorySlug(nextSlug);
    }
    setSubSlug("");
  };

  const resolvedSubSlug = activeCategory.innerCategories.some(
    (s) => s.slug === subSlug
  )
    ? subSlug
    : "";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    const selectedSub = activeCategory.innerCategories.find(
      (s) => s.slug === resolvedSubSlug
    );
    return (
      <div className="rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f7f7f5] text-[#8b6f47]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-2xl font-semibold text-[#121417]">
          Inquiry Received
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#4e5562]">
          Thank you, <span className="font-semibold text-[#121417]">{name}</span>.
          Your request for{" "}
          <span className="font-semibold text-[#121417]">
            {activeCategory.name}
            {selectedSub ? ` — ${selectedSub.name}` : ""}
          </span>{" "}
          has been recorded. Our division desk will follow up via{" "}
          <span className="font-medium text-[#121417]">{email}</span>.
        </p>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
          }}
          className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#121417] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#121417] uppercase transition-colors hover:bg-[#121417] hover:text-white"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-9"
    >
      <div className="border-b border-slate-100 pb-5">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8b6f47] uppercase">
          DIRECT INQUIRY
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold text-[#121417]">
          {deskLabel ? `Reach Our ${deskLabel} Desk` : "Reach Our Division Desk"}
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold tracking-[0.12em] text-[#121417] uppercase"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#fafaf8] px-4 py-3 text-sm text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold tracking-[0.12em] text-[#121417] uppercase"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#fafaf8] px-4 py-3 text-sm text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold tracking-[0.12em] text-[#121417] uppercase"
          >
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98470 00000"
            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#fafaf8] px-4 py-3 text-sm text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-category"
            className="block text-xs font-semibold tracking-[0.12em] text-[#121417] uppercase"
          >
            Main Category
          </label>
          <select
            id="contact-category"
            value={categorySlug}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#fafaf8] px-4 py-3 text-sm text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
          >
            {siteData.categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.index} — {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-sub"
            className="block text-xs font-semibold tracking-[0.12em] text-[#121417] uppercase"
          >
            Inner Category ({activeCategory.innerCategories.length} options in{" "}
            {activeCategory.name})
          </label>
          <select
            id="contact-sub"
            value={resolvedSubSlug}
            onChange={(e) => setSubSlug(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-[#fafaf8] px-4 py-3 text-sm text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
          >
            <option value="">General {activeCategory.name} Inquiry</option>
            {activeCategory.innerCategories.map((sub) => (
              <option key={sub.slug} value={sub.slug}>
                {sub.code} — {sub.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold tracking-[0.12em] text-[#121417] uppercase"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your consultation, admission, suite, or project inquiry details..."
            className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-[#fafaf8] px-4 py-3 text-sm text-[#121417] outline-none transition-colors focus:border-[#121417] focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        <p className="text-xs text-[#767d89]">
          Usually responds within one business day.
        </p>
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#121417] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8b6f47]"
        >
          <span>Submit Inquiry</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
