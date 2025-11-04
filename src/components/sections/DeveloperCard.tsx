"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import {
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Copy,
  Check,
  Mail,
  Phone,
  Globe,
} from "lucide-react";
import { toast } from "sonner";

const DeveloperCard = () => {
  const t = useTranslations("Footer.developerCard");
  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  const developerInfo = {
    name: t("name"),
    bio: t("bio"),
    email: t("email"),
    phone: t("phone"),
    website: t("website"),
    image: "/assets/images/developer-avatar.svg",
    socialLinks: {
      github: t("socialLinks.github"),
      linkedin: t("socialLinks.linkedin"),
      instagram: t("socialLinks.instagram"),
      twitter: t("socialLinks.twitter"),
    },
  };

  const copyToClipboard = async (text: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "email") {
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2000);
        toast.success(t("copySuccess"));
      } else {
        setPhoneCopied(true);
        setTimeout(() => setPhoneCopied(false), 2000);
        toast.success(t("copySuccess"));
      }
    } catch (err) {
      toast.error(t("copyError"));
    }
  };

  const socialIcons = [
    { icon: Github, href: developerInfo.socialLinks.github, label: "GitHub" },
    { icon: Linkedin, href: developerInfo.socialLinks.linkedin, label: "LinkedIn" },
    { icon: Instagram, href: developerInfo.socialLinks.instagram, label: "Instagram" },
    { icon: Twitter, href: developerInfo.socialLinks.twitter, label: "Twitter" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className="w-80"
    >
      <Card className="bg-card border-border shadow-xl backdrop-blur-sm">
        {/* Card Header */}
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-primary/20">
              <Image
                src={developerInfo.image}
                alt={developerInfo.name}
                fill
                className="object-cover"
                onError={(e) => {
                  // Fallback to placeholder if image fails to load
                  e.currentTarget.src = "https://ui-avatars.com/api/?name=Khattab+Ahmed&background=3b82f6&color=fff&size=80&bold=true";
                }}
              />
            </div>
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">
            {developerInfo.name}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {developerInfo.bio}
          </p>
        </CardHeader>

        {/* Card Body */}
        <CardContent className="space-y-3">
          {/* Website */}
          <div className="flex items-center gap-3">
            <Globe className="w-4 h-4 text-primary shrink-0" />
            <Link
              href={developerInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground hover:text-primary transition-colors flex-1 truncate"
            >
              {developerInfo.website}
            </Link>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3">
            <Mail className="w-4 h-4 text-primary shrink-0" />
            <span className="text-sm text-foreground flex-1 truncate">
              {developerInfo.email}
            </span>
            <button
              onClick={() => copyToClipboard(developerInfo.email, "email")}
              className="p-1.5 rounded-md hover:bg-muted transition-colors"
              aria-label={t("copyEmail")}
            >
              {emailCopied ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              )}
            </button>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-primary shrink-0" />
            <a
              href={`tel:${developerInfo.phone.replace(/\s+/g, "")}`}
              className="text-sm text-foreground hover:text-primary transition-colors flex-1"
            >
              {developerInfo.phone}
            </a>
            <button
              onClick={() => copyToClipboard(developerInfo.phone, "phone")}
              className="p-1.5 rounded-md hover:bg-muted transition-colors"
              aria-label={t("copyPhone")}
            >
              {phoneCopied ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              )}
            </button>
          </div>
        </CardContent>

        {/* Card Footer */}
        <CardFooter className="flex justify-center gap-3 pt-4 border-t border-border">
          {socialIcons.map((social) => {
            const Icon = social.icon;
            return (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-muted hover:bg-primary/10 border border-border hover:border-primary/50 flex items-center justify-center transition-all duration-300 group"
                aria-label={social.label}
              >
                <Icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              </Link>
            );
          })}
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default DeveloperCard;

