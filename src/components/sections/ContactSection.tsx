"use client";

import { useTranslations } from "next-intl";
import WorldMap from "@/components/ui/world-map";
import { Mail, MapPin, Phone } from "lucide-react";

const ContactSection = () => {
  const t = useTranslations("ContactSection");

  // Middle East focused map connections - centered on Yemen
  const mapDots = [
    {
      start: { lat: 15.5527, lng: 48.5164 }, // Yemen (Sana'a)
      end: { lat: 12.8797, lng: 45.0369 }, // Yemen (Aden)
    },
    {
      start: { lat: 15.5527, lng: 48.5164 }, // Yemen (Sana'a)
      end: { lat: 24.7136, lng: 46.6753 }, // Saudi Arabia (Riyadh)
    },
    {
      start: { lat: 15.5527, lng: 48.5164 }, // Yemen (Sana'a)
      end: { lat: 25.2048, lng: 55.2708 }, // UAE (Dubai)
    },
    {
      start: { lat: 15.5527, lng: 48.5164 }, // Yemen (Sana'a)
      end: { lat: 29.3117, lng: 47.4818 }, // Kuwait
    },
    {
      start: { lat: 15.5527, lng: 48.5164 }, // Yemen (Sana'a)
      end: { lat: 23.8859, lng: 45.0792 }, // Saudi Arabia (Jeddah)
    },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      label: t("address.label"),
      items: [t("address.locations.0"), t("address.locations.1")],
      type: "address" as const,
    },
    {
      icon: Phone,
      label: t("phone.label"),
      items: [
        t("phone.numbers.0"),
        t("phone.numbers.1"),
        t("phone.numbers.2"),
      ],
      type: "phone" as const,
    },
    {
      icon: Mail,
      label: t("email.label"),
      items: [t("email.address")],
      type: "email" as const,
    },
  ];

  return (
    <section
      className="relative w-full overflow-hidden bg-background py-12 sm:py-16 md:py-20 lg:py-24"
      id="contact"
    >
      {/* Background Map - Middle East Focus */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20 pointer-events-none">
        <div className="w-full h-full scale-150 sm:scale-125 md:scale-110 origin-center">
          <WorldMap dots={mapDots} lineColor="#00a48b" />
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-10 sm:mb-14 md:mb-16 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            {t("title")}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </header>

        {/* Contact Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <article
                key={info.type}
                className="group relative bg-card border border-border rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:shadow-xl hover:border-primary/50 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="flex justify-center mb-5">
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300" />
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                    </div>
                  </div>
                </div>

                {/* Label */}
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 text-center">
                  {info.label}
                </h3>

                {/* Items */}
                <address className="not-italic space-y-2">
                  {info.items.map((item, idx) => {
                    const isEmail = info.type === "email";
                    const isPhone = info.type === "phone";

                    const content = (
                      <span className="text-sm sm:text-base text-muted-foreground group-hover:text-foreground transition-colors duration-200 block text-center">
                        {item}
                      </span>
                    );

                    if (isEmail) {
                      return (
                        <a
                          key={idx}
                          href={`mailto:${item}`}
                          className="block hover:text-primary transition-colors duration-200"
                          aria-label={`${t("email.label")}: ${item}`}
                        >
                          {content}
                        </a>
                      );
                    }

                    if (isPhone) {
                      const phoneNumber = item.replace(/\s+/g, "");
                      return (
                        <a
                          key={idx}
                          href={`tel:${phoneNumber}`}
                          className="block hover:text-primary transition-colors duration-200"
                          dir="ltr"
                          aria-label={`${t("phone.label")}: ${item}`}
                        >
                          {content}
                        </a>
                      );
                    }

                    return <div key={idx}>{content}</div>;
                  })}
                </address>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

