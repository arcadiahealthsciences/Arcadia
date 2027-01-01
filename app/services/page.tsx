import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CategoriesDirectory from "@/components/CategoriesDirectory";

export const metadata: Metadata = {
  title: "Services & Categories",
  description:
    "Explore Arcadia Castle's four main service divisions — Healthcare, Education, Agriculture, and Tours & Travels — along with every specialized sub-service.",
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        title="Services & Divisions"
        image="/img/campus-green-avenue.jpg"
        imageAlt="Green garden avenue inside Arcadia Castle campus"
      />

      <CategoriesDirectory />
    </div>
  );
}
