import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function ContactBannerSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-8 lg:px-12">
        <div
          data-aos="fade-up"
          className="rounded-3xl border border-slate-200/90 bg-[#fafaf8] px-6 py-12 sm:px-12 sm:py-16"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8b6f47] uppercase">
                CONNECT WITH ARCADIA CASTLE
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#121417] sm:text-4xl">
                Questions across any of our four divisions?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4e5562] sm:text-base">
                Whether you are booking a clinical visit, exploring an academic
                program, inquiring about residences, or reaching our retail studio,
                our central desk routes you straight to the right team.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#121417] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8b6f47]"
              >
                <span>Go to Contact Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-[#4e5562]">
                <a
                  href={siteData.brand.phoneHref}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#121417]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#8b6f47]" />
                  <span>{siteData.brand.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${siteData.brand.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#121417]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#8b6f47]" />
                  <span>{siteData.brand.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
