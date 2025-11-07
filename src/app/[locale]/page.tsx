import { useTranslations } from "next-intl";
import HeroSection from "@/components/sections/HeroSection";
import AboutUsSection from "@/components/sections/AboutUsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import OutPartners from "@/components/sections/OutPartners";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div>
      <main className="flex flex-col">
        <HeroSection />
        <AboutUsSection />
        <ServicesSection />
        {/* <OutPartners /> */}
        <ContactSection />
      </main>
    </div>
  );
}
