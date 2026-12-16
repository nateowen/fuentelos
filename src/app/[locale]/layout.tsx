import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import "lenis/dist/lenis.css";
import "../globals.css";
import { routing } from "@/i18n/routing";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import SmoothScroll from "@/components/SmoothScroll";
import LanguagePrompt from "@/components/LanguagePrompt";

const keywordsByLocale: Record<string, string[]> = {
  en: [
    "non-alcoholic sparkling beverage",
    "premium sparkling beverage",
    "Spanish sparkling beverage",
    "non-alcoholic wine alternative",
    "non-alcoholic champagne alternative",
    "celebration drink",
    "alcohol-free beverage",
    "premium non-alcoholic drink",
    "Spanish heritage",
    "Castilla-La Mancha",
    "Tempranillo grapes",
    "Airén grapes",
    "zero added sugars",
  ],
  es: [
    "bebida espumosa sin alcohol",
    "bebida espumosa premium",
    "bebida espumosa española",
    "alternativa al vino sin alcohol",
    "alternativa al champán sin alcohol",
    "bebida para celebrar",
    "bebida sin alcohol",
    "herencia española",
    "Castilla-La Mancha",
    "uva Tempranillo",
    "uva Airén",
    "sin azúcares añadidos",
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: {
      default: t("homeTitle"),
      template: "%s | Fuentelo's",
    },
    description: t("homeDescription"),
    keywords: keywordsByLocale[locale] ?? keywordsByLocale.en,
    authors: [{ name: "Fuentelo's" }],
    creator: "Fuentelo's",
    publisher: "Fuentelo's",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL("https://fuentelos.com"),
    alternates: {
      canonical: locale === routing.defaultLocale ? "/" : `/${locale}`,
      languages: {
        en: "/",
        "es-ES": "/es",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_ES" : "en_US",
      url:
        locale === routing.defaultLocale
          ? "https://fuentelos.com"
          : `https://fuentelos.com/${locale}`,
      siteName: "Fuentelo's™",
      title: t("homeTitle"),
      description: t("homeDescription"),
      images: [
        {
          // PNG render of the SVG label: link previews don't support SVG.
          url: `/labels/share/white_${locale === "es" ? "es" : "en"}.png`,
          width: 1200,
          height: 1200,
          alt: locale === "es" ? "Bebida espumosa premium de Fuentelo's™" : "Fuentelo's™ Premium Sparkling Beverage",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("homeTitle"),
      description: t("homeDescription"),
      images: [`/labels/share/white_${locale === "es" ? "es" : "en"}.png`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "your-google-verification-code",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering for this locale.
  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <head>
        <StructuredData />
      </head>
      <body className="antialiased bg-neutral text-blue">
        <NextIntlClientProvider>
          <SmoothScroll>
            <Navigation />
            <main>{children}</main>
            <Footer />
            <LanguagePrompt />
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
