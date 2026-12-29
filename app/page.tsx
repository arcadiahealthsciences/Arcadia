import HeroSection from "@/components/home/HeroSection";
import OverviewStrip from "@/components/home/OverviewStrip";
import CategoriesShowcase from "@/components/home/CategoriesShowcase";
import CategoryExplorer from "@/components/home/CategoryExplorer";
import AboutPreviewSection from "@/components/home/AboutPreviewSection";
import ContactBannerSection from "@/components/home/ContactBannerSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OverviewStrip />
      <CategoriesShowcase />
      <CategoryExplorer />
      <AboutPreviewSection />
      <ContactBannerSection />
    </>
  );
}
