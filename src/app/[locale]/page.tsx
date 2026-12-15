"use client";

import { useTranslations } from "next-intl";
import BrandText from "@/components/BrandText";
import Reveal from "@/components/Reveal";
import ExpandingImage from "@/components/ExpandingImage";
import Hero from "@/components/home/Hero";
import MissionScroller from "@/components/home/MissionScroller";
import ProcessSteps from "@/components/home/ProcessSteps";

export default function Home() {
  const t = useTranslations("Home");

  return (
    <div className="flex flex-col">
      <Hero />

      <div className="mt-20 md:mt-32">
        <MissionScroller />
      </div>

      <div className="lg:mt-16">
        <ProcessSteps />
      </div>

      {/* The joys of choosing non-alcoholic beverages */}
      <section className="pt-16 lg:pt-32">
        <div className="site-grid gap-y-6 md:items-baseline-last">
          <Reveal className="col-span-4">
            <h2 className="font-fisterra text-blue leading-[0.95] text-[clamp(2.25rem,4.4vw,4.25rem)]">
              {t("joysTitle")}
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="col-span-4 md:col-start-6 md:col-span-3">
            <p className="text-sm md:text-base leading-snug text-light-blue md:text-right">
              <BrandText text={t("joysBody")} />
            </p>
          </Reveal>
        </div>
        <div className="mt-10 md:mt-16">
          <ExpandingImage src="/images/hero-slideshow/kids.jpeg" alt={t("joysImageAlt")} />
        </div>
      </section>
    </div>
  );
}
