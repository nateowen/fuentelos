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
    headshot: "/headshots/nate.JPG",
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

const VALUES = [
  { title: "valueCelebrationTitle", body: "valueCelebrationBody", color: "rose" },
  { title: "valueExcellenceTitle", body: "valueExcellenceBody", color: "white-grape" },
  { title: "valueGritTitle", body: "valueGritBody", color: "green" },
  { title: "valueTraditionTitle", body: "valueTraditionBody", color: "light-blue" },
] as const;

// Spelled out in full so Tailwind can see every class.
const VALUE_STYLES = {
  rose: "border-rose text-rose hover:bg-rose",
  "white-grape": "border-white-grape text-white-grape hover:bg-white-grape",
  green: "border-green text-green hover:bg-green",
  "light-blue": "border-light-blue text-light-blue hover:bg-light-blue",
} as const;

const sectionTitle = "font-fisterra text-blue leading-[0.95] text-[clamp(2.25rem,4.4vw,4.25rem)]";

export default function AboutClient() {
  const t = useTranslations("About");
  const tc = useTranslations("Contact");
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="pt-28 md:pt-40">
        <div className="site-grid gap-y-6 md:items-baseline-last">
          <Reveal className="col-span-4 md:col-span-6">
            <h1 className="font-fisterra text-blue leading-[0.88] text-[clamp(2.75rem,6.2vw,6.25rem)]">
              {t("title")}
            </h1>
          </Reveal>
          <Reveal delay={0.15} className="col-span-4 md:col-span-2">
            <p className="text-sm leading-snug text-light-blue md:text-right">{t("intro")}</p>
          </Reveal>
        </div>

        {/* Values: one per two columns */}
        <div className="site-grid mt-12 md:mt-20 gap-y-4">
          {VALUES.map((value, i) => (
            <Reveal key={value.title} delay={i * 0.08} className="col-span-4 md:col-span-4 lg:col-span-2 h-full">
              <div
                className={`h-full min-h-64 border-2 p-5 flex flex-col justify-between gap-8 transition-colors duration-500 hover:text-neutral ${VALUE_STYLES[value.color]}`}
              >
                <p className="text-sm leading-snug">{t(value.body)}</p>
                <h3 className="font-fisterra text-3xl md:text-4xl leading-none text-right">
                  {t(value.title)}
                </h3>
              </div>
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
        <div className="site-grid mt-10 md:mt-16 gap-y-6">
          <Reveal className="col-span-4">
            <h2 className={sectionTitle}>{t("legacyTitle")}</h2>
          </Reveal>
          <Reveal delay={0.15} className="col-span-4 flex flex-col gap-4 text-sm md:text-base leading-relaxed text-light-blue">
            <p>{t("legacyP1")}</p>
            <p>
              {t("legacyP2Pre")}
              <em>{t("legacyP2Mosto")}</em>
              {t("legacyP2Post")}
            </p>
            <p>{t("legacyP3")}</p>
            <p><BrandText text={t("legacyP4")} /></p>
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

      {/* Team: four across on desktop, two on phones */}
      <section className="pt-24 md:pt-40">
        <div className="site-grid gap-y-10 md:gap-y-14">
          <Reveal className="col-span-full">
            <h2 className={sectionTitle}>{t("teamTitle")}</h2>
          </Reveal>
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={(i % 4) * 0.08} className="col-span-2">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={member.headshot}
                  alt={member.name}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
              <h3 className="mt-3 text-sm md:text-base uppercase tracking-wide text-blue">{member.name}</h3>
              <p className="text-xs md:text-sm text-light-blue">{t(member.roleKey)}</p>
            </Reveal>
          ))}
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
