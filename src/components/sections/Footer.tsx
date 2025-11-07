"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { Link as LinkNavigation } from "@/i18n/navigation";
import { Separator } from "@/components/ui/separator";
import { HoverCard } from "@/components/ui/hover-card";
import DeveloperCard from "@/components/sections/DeveloperCard";
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  Mail, 
  MapPin, 
  Phone,
  ChevronRight
} from "lucide-react";

const Footer = () => {
  const t = useTranslations("Footer");
  const contactT = useTranslations("ContactSection");
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: t("quickLinks.home"), href: "/" },
    { label: t("quickLinks.aboutUs"), href: "/about" },
    { label: t("quickLinks.services"), href: "/services" },
    { label: t("quickLinks.partners"), href: "/partners" },
    { label: t("quickLinks.contact"), href: "/contact" },
  ];

  const services = [
    { label: t("services.medicalSupplies"), href: "/services/medicalSuppliesProvision" },
    { label: t("services.management"), href: "/services/managementAndOperation" },
    { label: t("services.furnishing"), href: "/services/furnishingAndPreparation" },
    { label: t("services.evaluation"), href: "/services/evaluationAndConsultations" },
    { label: t("services.design"), href: "/services/designAndConstruction" },
  ];

  const socialLinks = [
    {
      name: t("social.facebook"),
      icon: Facebook,
      href: "#",
      ariaLabel: "Facebook",
    },
    {
      name: t("social.twitter"),
      icon: Twitter,
      href: "#",
      ariaLabel: "Twitter",
    },
    {
      name: t("social.linkedin"),
      icon: Linkedin,
      href: "#",
      ariaLabel: "LinkedIn",
    },
    {
      name: t("social.instagram"),
      icon: Instagram,
      href: "#",
      ariaLabel: "Instagram",
    },
  ];

  return (
    <footer className="relative w-full bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                <Image
                  src="/assets/images/logo-icon.svg"
                  alt="Al Riyadah Medical Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                {t("about.title")}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {t("about.description")}
            </p>
            
            {/* Social Links */}
            <div className="pt-4">
              <h4 className="text-sm font-semibold text-foreground mb-3">
                {t("social.title")}
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      aria-label={social.ariaLabel}
                      className="w-9 h-9 rounded-full bg-muted hover:bg-primary/10 border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 group"
                    >
                      <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              {t("quickLinks.title")}
            </h3>
            <nav aria-label="Quick navigation links">
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-2 text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              {t("services.title")}
            </h3>
            <nav aria-label="Services links">
              <ul className="space-y-2.5">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      href={service.href}
                      className="group flex items-start gap-2 text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0 group-hover:scale-125 transition-transform duration-200" />
                      <span>{service.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              {t("contact.title")}
            </h3>
            <address className="not-italic space-y-4">
              {/* Address */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-foreground">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-sm font-semibold">
                    {t("contact.address")}
                  </span>
                </div>
                <div className="pl-6 space-y-1">
                  <p className="text-sm text-muted-foreground">
                    {contactT("address.locations.0")}
                  </p>
                  {/* <p className="text-sm text-muted-foreground">
                    {contactT("address.locations.1")}
                  </p> */}
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-foreground">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-sm font-semibold">
                    {t("contact.phone")}
                  </span>
                </div>
                <div className="pl-6 space-y-1">
                  <a
                    href={`tel:${contactT("phone.numbers.0").replace(/\s+/g, "")}`}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    // dir="ltr"
                  >
                    {contactT("phone.numbers.0")}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-foreground">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-sm font-semibold">
                    {t("contact.email")}
                  </span>
                </div>
                <div className="pl-6">
                  <a
                    href={`mailto:${contactT("email.address")}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 break-all"
                  >
                    {contactT("email.address")}
                  </a>
                </div>
              </div>
            </address>
          </div>
        </div>

        {/* Divider */}
        <Separator className="my-8 sm:my-10" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
            {t("copyright", { year: currentYear })}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-right">
              {t("poweredBy")}
            </p> */}
            <HoverCard
              content={<DeveloperCard />}
              side="top"
              align="center"
              className="inline-block"
            >
              <span className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                {t("builtWithLove")}
              </span>
            </HoverCard>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

