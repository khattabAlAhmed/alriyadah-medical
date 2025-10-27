import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import HeroSection from "@/components/sections/HeroSection";
import AboutUsSection from "@/components/sections/AboutUsSection";
import ServicesSection from "@/components/sections/ServicesSection";

export default function Home() {
  const t = useTranslations('HomePage');
  return (
    <div>
      <Header />
      <main className="flex flex-col">
        <HeroSection />
        <AboutUsSection />
        <ServicesSection />
      </main>
    </div>
  );
}
