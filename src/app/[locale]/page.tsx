import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import HeroSection from "@/components/sections/HeroSection";
import AboutUsSection from "@/components/sections/AboutUsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import OutPartners from "@/components/sections/OutPartners";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  const t = useTranslations('HomePage');
  return (
    <div>
      <Header />
      <main className="flex flex-col">
        <HeroSection />
        <AboutUsSection />
        <ServicesSection />
        <OutPartners />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
