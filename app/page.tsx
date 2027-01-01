import HeroSection from "@/components/home/HeroSection";
import CategoryIconStrip from "@/components/home/CategoryIconStrip";
import AboutPreviewSection from "@/components/home/AboutPreviewSection";
import CategoriesShowcase from "@/components/home/CategoriesShowcase";
import FeaturedGallerySection from "@/components/home/FeaturedGallerySection";
import CampusVideoBanner from "@/components/home/CampusVideoBanner";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryIconStrip />
      <AboutPreviewSection />
      <CategoriesShowcase />
      <FeaturedGallerySection />
      <CampusVideoBanner />
      <TestimonialsSection />
    </>
  );
}
