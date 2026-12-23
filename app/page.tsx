import LandingSection from "@/app/components/LandingSection";
import ClientReviewsSection from "@/app/components/ClientReviewsSection";
import PartnersSection from "@/app/components/PartnersSection";
import CarForSaleSection from "@/app/components/CarForSaleSection";
import AboutSection from "@/app/components/AboutSection";
import CarXpertSection from "@/app/components/CarXpertSection";

export default function Home() {
  return (
    <div className="flex flex-col gap-24">
      <LandingSection />
      <AboutSection />
      <PartnersSection />
      <CarXpertSection />
      <CarForSaleSection />
      <ClientReviewsSection />
    </div>
  );
}
