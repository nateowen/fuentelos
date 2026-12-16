"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import BrandText from "@/components/BrandText";
import Reveal from "@/components/Reveal";
import ExpandingImage from "@/components/ExpandingImage";
import ContactForm from "@/components/ContactForm";

const TEAM = [
  {
    name: "Shawn Stewart",
    roleKey: "roleFounderCeo",
    headshot: "/headshots/Shawn Stewart Headshot.JPG",
  },
  {
    name: "Cristina Stewart",
    roleKey: "roleCofounderCfo",
    headshot: "/headshots/Cristina Stewart Headshot.png",
  },
  {
    name: "Rosa de la Fuente",
    roleKey: "roleCoo",
    headshot: "/headshots/rosa.jpg",
  },
  {
    name: "Sofia Stewart",
    roleKey: "roleSocialMedia",
    headshot: "/headshots/sofia.jpg",
  },
  {
    name: "Karen Gudmundson",
    roleKey: "roleBizDev",
    headshot: "/headshots/Karen Gudmundson Headshot.jpg",
  },
  {
    name: "Jose Luis de la Fuente",
    roleKey: "roleBizDev",
    headshot: "/headshots/jose-luis.JPG",
  },
  {
    name: "Nate Owen",
    roleKey: "roleBrandDirector",
    headshot: "/headshots/nate.jpg",
  },
  {
    name: "Carlos de la Fuente",
    roleKey: "roleLogistics",
    headshot: "/headshots/Carlos.png",
  },
  {
    name: "Maria Dolores de la Fuente",
    roleKey: "roleAdministration",
    headshot: "/headshots/Mariado.png",
  },
  {
    name: "Victoria Stewart",
    roleKey: "roleMarketing",
    headshot: "/headshots/Victoria.png",
  },
] as const;

// The country name is the label above each one, so it isn't repeated in the address.
const OFFICES = [
  {
    labelKey: "us",
    phone: "801 500 5094",
    tel: "tel:+18015005094",
    address: ["290 West 1310 North", "Orem, UT 84057"],
  },
  {
    labelKey: "spain",
    phone: "658 151 639",
    tel: "tel:+34658151639",
    address: ["Cl. de Ayala, 59, 2b", "Salamanca, 28001 Madrid"],
  },
] as const;

// The values mosaic. Phones use 2 columns; from md up it's 12 columns by 2 rows,
// with the square brand tile setting the height of the whole block.
const VALUES = [
  { titleKey: null, className: "col-span-2 aspect-square md:col-span-5 md:row-span-2 bg-rose" },
  { titleKey: "valueCelebrationTitle", className: "col-span-2 md:col-span-5 bg-rose" },
  { titleKey: "valueExcellenceTitle", className: "md:col-span-2 bg-white-grape" },
  { titleKey: "valueGritTitle", className: "md:col-span-3 bg-white-grape" },
  { titleKey: "valueTraditionTitle", className: "col-span-2 md:col-span-4 bg-rose" },
] as const;

const sectionTitle = "font-fisterra text-blue leading-[0.95] text-[clamp(2.25rem,4.4vw,4.25rem)]";

export default function AboutClient() {
  const t = useTranslations("About");
  const tc = useTranslations("Contact");
  return (
    <div className="flex flex-col">
      {/* Values */}
      <section className="pt-28 md:pt-40">
        <div className="site-grid gap-y-8 md:gap-y-16">
          <Reveal className="col-span-full">
            <h1 className="font-fisterra text-blue text-right leading-[0.88] text-[clamp(2.75rem,6.9vw,7rem)]">
              {t("title")}
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="col-span-4 lg:col-span-3">
            <p className="max-w-[27rem] text-sm md:text-base leading-snug text-light-blue">{t("intro")}</p>
          </Reveal>
        </div>

        <div className="mt-8 md:mt-10 px-(--margin) grid grid-cols-2 md:grid-cols-12 md:grid-rows-2 gap-(--gutter)">
          {VALUES.map(({ titleKey, className }, i) => (
            <Reveal
              key={titleKey ?? "brand"}
              delay={i * 0.08}
              className={`min-h-44 md:min-h-0 p-3 md:max-lg:p-2 flex items-end justify-end ${className}`}
            >
              <h2 className="font-fisterra text-neutral text-right leading-none text-2xl md:text-base lg:text-[clamp(1.375rem,2.3vw,2.75rem)]">
                {titleKey ? t(titleKey) : "Fuentelo’s"}
              </h2>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Legacy */}
      <section className="pt-24 md:pt-40">
        <ExpandingImage
          src="/images/Abuelos.jpg"
          alt={t("legacyImageAlt")}
          imageClassName="object-cover object-top"
        />
        {/* The standard section title size, set on two lines (a touch smaller on narrow
            phones so the Spanish fits). From md up the story is pulled up by one line
            height, so it starts beside the second line and hangs below it. */}
        <div className="site-grid mt-10 md:mt-16 gap-y-6 md:gap-y-0 [--legacy-size:min(2.25rem,9.2vw)] md:[--legacy-size:clamp(2.25rem,4.4vw,4.25rem)]">
          <Reveal className="col-span-full">
            <h2 className="font-fisterra text-blue leading-[0.95] text-(length:--legacy-size)">
              {t("legacyTitle")
                .split("|")
                .map((line) => (
                  <span key={line} className="block">{line} </span>
                ))}
            </h2>
          </Reveal>
          <Reveal
            delay={0.15}
            className="col-span-4 md:col-start-6 md:col-span-3 md:mt-[calc(var(--legacy-size)*-0.95)] flex flex-col gap-4 text-sm md:text-base leading-relaxed text-light-blue"
          >
            <p>{t.rich("legacyP1", { em: (chunks) => <em>{chunks}</em> })}</p>
            <p><BrandText text={t("legacyP2")} /></p>
          </Reveal>
        </div>
      </section>

      {/* Essence */}
      <section className="pt-24 md:pt-40">
        <div className="site-grid gap-y-8 md:items-end">
          <Reveal className="col-span-4 relative aspect-[4/3] md:aspect-square overflow-hidden">
            <Image
              src="/images/Vineyards.jpg"
              alt={t("essenceImageAlt")}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <div className="col-span-4 flex flex-col gap-6">
            <Reveal>
              <h2 className={sectionTitle}>{t("essenceTitle")}</h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-sm md:text-base leading-relaxed text-light-blue">
                <BrandText text={t("essenceBody")} />
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Team: a compact list on phones; from md up, small portraits five across beside the title */}
      <section className="pt-24 md:pt-40">
        <div className="site-grid gap-y-8">
          <Reveal className="col-span-full lg:col-span-3">
            <h2 className={sectionTitle}>{t("teamTitle")}</h2>
          </Reveal>
          <ul className="col-span-full lg:col-span-5 grid gap-x-(--gutter) gap-y-4 md:grid-cols-5 md:gap-y-8">
            {TEAM.map((member, i) => (
              <li key={member.name}>
                <Reveal delay={(i % 5) * 0.06} className="flex items-center gap-4 md:block">
                  <div className="relative w-14 shrink-0 aspect-square md:w-full md:aspect-[4/5] overflow-hidden">
                    <Image
                      src={member.headshot}
                      alt={member.name}
                      fill
                      sizes="(min-width: 1024px) 13vw, (min-width: 768px) 20vw, 56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="md:mt-2">
                    <h3 className="text-sm md:text-xs uppercase tracking-wide leading-snug text-blue">{member.name}</h3>
                    <p className="text-xs leading-snug text-light-blue">{t(member.roleKey)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="pt-24 md:pt-40 scroll-mt-24">
        <div className="site-grid gap-y-12">
          <div className="col-span-4 md:col-span-3 flex flex-col gap-8 md:gap-12">
            <Reveal>
              <h2 className={sectionTitle}>{t("contactTitle")}</h2>
            </Reveal>
            {OFFICES.map((office, i) => (
              <Reveal key={office.labelKey} delay={0.1 + i * 0.08}>
                <h3 className="text-sm uppercase tracking-wide text-light-blue">{tc(office.labelKey)}</h3>
                <a
                  href={office.tel}
                  className="mt-2 inline-block font-fisterra text-blue text-3xl md:text-4xl leading-none hover:text-rose transition-colors"
                >
                  {office.phone}
                </a>
                <address className="mt-2 not-italic text-sm md:text-base leading-snug text-light-blue">
                  {office.address.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </address>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15} className="col-span-4 md:col-start-5">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
