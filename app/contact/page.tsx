import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import ContactDirectoryClient from "@/components/ContactDirectoryClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Arcadia Castle across Healthcare, Education, Living & Hospitality, and Lifestyle & Craft.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200/80 bg-[#fafaf8] py-14 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 text-xs text-[#767d89]">
            <Link href="/" className="transition-colors hover:text-[#121417]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#121417]">Contact Us</span>
          </div>

          <p className="mt-6 text-[11px] font-semibold tracking-[0.22em] text-[#8b6f47] uppercase">
            CONNECT WITH US
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-[#121417] sm:text-5xl">
            Start a Conversation with Arcadia Castle.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4e5562] sm:text-lg">
            Choose the relevant main division and inner category to route your
            inquiry directly to our specialist desk.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-3xl border border-slate-200 bg-[#fafaf8]" />
            }
          >
            <ContactDirectoryClient />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
