import { TopHeader } from "@/components/top-header";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { EventPopup } from "@/components/event-popup";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturesSection } from "@/components/home/features-section";
import { StatsSection } from "@/components/home/stats-section";
import { MembersCarousel } from "@/components/home/members-carousel";
import { PhotoGalleryPreview } from "@/components/home/photo-gallery-preview";
import { CTASection } from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopHeader />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <MembersCarousel />
        <PhotoGalleryPreview />
        <CTASection />
      </main>
      <Footer />
      <EventPopup />
    </div>
  );
}
