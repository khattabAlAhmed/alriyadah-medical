"use client";

import { useTranslations } from "next-intl";
import { Marquee } from "@/components/ui/marquee";
import Image from "next/image";

const OutPartners = () => {
  const t = useTranslations("OutPartners");

  const partners = [
    {
      id: "moh",
      name: t("partners.moh"),
      logo: "/assets/images/moh-logo.png",
    },
    {
      id: "europeanHospital",
      name: t("partners.europeanHospital"),
      logo: "/assets/images/meh-logo.png",
    },
    {
      id: "unicef",
      name: t("partners.unicef"),
      logo: "/assets/images/unicef.png",
    },
    {
      id: "yemeniGermanHospital",
      name: t("partners.yemeniGermanHospital"),
      logo: "/assets/images/ygh-logo.png",
    },
    {
      id: "heartCenter",
      name: t("partners.heartCenter"),
      logo: "/assets/images/pmbsh-logo.png",
    },
  ];

  const PartnerCard = ({ name, logo }: { name: string; logo: string }) => {
    return (
      <div className="relative mx-4 flex h-24 w-40 sm:h-28 sm:w-48 md:h-32 md:w-56 items-center justify-center rounded-xl border border-border bg-card p-4 transition-all hover:bg-accent hover:shadow-lg">
        <div className="flex flex-col items-center gap-3">
          <div className="relative h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16">
            <Image
              src={logo}
              alt={name}
              fill
              className="object-contain opacity-70 transition-opacity hover:opacity-100"
            />
          </div>
          <p className="text-center text-xs sm:text-sm font-medium text-muted-foreground line-clamp-2">
            {name}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section className="relative w-full overflow-hidden bg-background py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-12 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            {t("title")}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <Marquee pauseOnHover className="[--duration:30s] [--gap:1rem]">
            {partners.map((partner) => (
              <PartnerCard key={partner.id} {...partner} />
            ))}
          </Marquee>
          <Marquee reverse pauseOnHover className="[--duration:30s] [--gap:1rem] mt-4">
            {partners.map((partner) => (
              <PartnerCard key={`${partner.id}-reverse`} {...partner} />
            ))}
          </Marquee>
          
          {/* Gradient overlays */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-background"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-linear-to-l from-background"></div>
        </div>
      </div>
    </section>
  );
};

export default OutPartners;