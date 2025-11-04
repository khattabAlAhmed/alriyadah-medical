import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { hasLocale } from 'next-intl';
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";


type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const metaTitle = locale === 'ar' 
    ? "الريادة الوطنية للخدمات الطبية والتجارة"
    : "Al-Riyadah Al-Wataniya For Medical Services and Trade";
  
  const metaDescription = locale === 'ar'
    ? "شركة رائدة في الاستشارات الهندسية الطبية وبناء وتجهيز وتأثيث وإعادة تأهيل المستشفيات بخبرة تتجاوز 15 عامًا. نقدم خدمات متكاملة تشمل الاستشارات الهندسية الطبية وبناء وتجهيز وتأثيث وإعادة تأهيل المستشفيات."
    : "A leading company in medical engineering consultations and building, equipping, furnishing, and rehabilitating hospitals with over 15 years of experience. We provide integrated services including medical engineering consultations and building, equipping, furnishing, and rehabilitating hospitals.";

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: locale === 'ar' 
      ? "اليمن, خدمات طبية, إدارة مستشفيات, توريد معدات طبية, استشارات صحية"
      : "Yemen, medical services, hospital management, medical equipment, health consultations",
    authors: [{ name: "Al-Riyadah Al-Wataniya" }],
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      type: 'website',
      locale: locale === 'ar' ? 'ar_YE' : 'en_US',
      siteName: locale === 'ar' ? 'الريادة الوطنية' : 'Al-Riyadah Al-Wataniya',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
    },
    alternates: {
      canonical: '/',
      languages: {
        'ar': '/ar',
        'en': '/en',
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  // Ensure that the incoming `locale` is valid
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  const fontClass = 'font-sans';

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning={true}>
      <head>
      <meta name="google-site-verification" content="c92756e2c4f158d9" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${fontClass} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>

        <NextIntlClientProvider messages={messages}>
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
