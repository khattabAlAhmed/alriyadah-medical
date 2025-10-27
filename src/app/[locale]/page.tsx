import { useTranslations } from "next-intl";
import Header from "@/components/Header";
import HeroSection from "@/components/sections/HeroSection";

export default function Home() {
  const t = useTranslations('HomePage');
  return (
    <div>
      <Header />
      <main className="flex flex-col">
        <HeroSection />
      </main>
    </div>
  );
}
