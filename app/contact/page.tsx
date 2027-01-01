import { Suspense } from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactDirectoryClient from "@/components/ContactDirectoryClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Arcadia Castle in Chalakudy across Healthcare, Education, Agriculture, and Tours & Travels.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        title="Contact Us"
        image="/img/campus-welcome-gate.jpg"
        imageAlt="Welcoming garden entrance at Arcadia Castle"
      />

      <section className="py-14 sm:py-18">
        <div className="container mx-auto px-4 sm:px-8 lg:px-12">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-3xl border border-[#1c1210]/10 bg-[#f9f8f6]" />
            }
          >
            <ContactDirectoryClient />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
