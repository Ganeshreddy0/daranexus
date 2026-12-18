import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { CategorySection } from "@/components/home/CategorySection";
import { PopularServices } from "@/components/home/PopularServices";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { PartnerSection } from "@/components/home/PartnerSection";
import { PromotionalBanner } from "@/components/home/PromotionalBanner";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQSection } from "@/components/home/FAQSection";
import { AppDownloadSection } from "@/components/home/AppDownloadSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CategorySection />
        <PopularServices />
        <FeaturedServices />
        <HowItWorks />
        <WhyChooseUs />
        <PartnerSection />
        <PromotionalBanner />
        <Testimonials />
        <FAQSection />
        <AppDownloadSection />
      </main>
      <Footer />
    </div>
  );
}
