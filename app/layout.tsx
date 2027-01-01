import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomNav from "@/components/MobileBottomNav";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import "lenis/dist/lenis.css";
import "aos/dist/aos.css";
import "swiper/css";
import "swiper/css/pagination";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Arcadia Castle | Healthcare, Education, Agriculture & Travels",
    template: "%s | Arcadia Castle",
  },
  description:
    "Arcadia Castle — Biodiversity Campus in Chalakudy uniting Healthcare (Homeopathy, Dental, Ayurveda, Psychiatry), Education, Sustainable Agriculture, and Tours & Travels.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${cormorant.variable}`}>
      <body className="min-h-screen bg-white text-[#1c1210] antialiased selection:bg-[#1b6b40] selection:text-white">
        <SmoothScroll>
          <div id="top" className="relative flex min-h-screen flex-col bg-white">
            <Header />
            <main className="flex-1 pt-16 lg:pt-0">{children}</main>
            <Footer />
            <WhatsAppFloat />
            <MobileBottomNav />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
