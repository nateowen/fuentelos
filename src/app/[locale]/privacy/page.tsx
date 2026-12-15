import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import BrandText from "@/components/BrandText";

// The policy text lives in messages/*.json under "Privacy". If the site starts
// collecting anything new (analytics, a shop, a newsletter), update it there,
// in both languages, along with the "updated" date.
type Section = {
  title: string;
  body: string[];
  list?: string[];
  link?: { label: string; href: string };
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("privacyTitle"),
    description: t("privacyDescription"),
    alternates: {
      canonical: locale === "en" ? "/privacy" : `/${locale}/privacy`,
      languages: {
        en: "/privacy",
        "es-ES": "/es/privacy",
        "x-default": "/privacy",
      },
    },
    openGraph: {
      title: t("privacyTitle"),
      description: t("privacyDescription"),
    },
  };
}

export default async function Privacy({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Privacy" });
  const sections = t.raw("sections") as Section[];

  return (
    <div className="site-grid gap-y-12 md:gap-y-20 pt-28 md:pt-40">
      <h1 className="col-span-full font-fisterra text-blue leading-[0.88] text-[clamp(2.75rem,6.2vw,6.25rem)]">
        {t("title")}
      </h1>

      <p className="col-span-4 md:col-span-2 text-sm leading-snug text-light-blue">{t("updated")}</p>
      <div className="col-span-4 md:col-start-4 md:col-span-5 flex flex-col gap-12 md:gap-16">
        <p className="text-lg md:text-xl leading-snug text-blue">
          <BrandText text={t("intro")} />
        </p>
        {sections.map((section) => (
          <section key={section.title} className="flex flex-col gap-4 text-sm md:text-base leading-relaxed text-light-blue">
            <h2 className="font-fisterra text-blue text-3xl md:text-4xl leading-none">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.list && (
              <ul className="list-disc pl-5 flex flex-col gap-2">
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.link && (
              <a href={section.link.href} className="self-start break-all text-blue underline underline-offset-4 hover:text-rose transition-colors">
                {section.link.label}
              </a>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
