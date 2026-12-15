"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import NutritionFacts from "@/components/NutritionFacts";
import NutritionTableEU, { type NutritionEU } from "@/components/NutritionTableEU";
import PairingsGallery from "@/components/PairingsGallery";
import Reveal from "@/components/Reveal";
import BrandText from "@/components/BrandText";

const roseNutrition = [
  { label: "Calories", value: "110", dailyValue: "0%" },
  { label: "Total Fat", value: "0g", dailyValue: "0%" },
  { label: "Cholesterol", value: "0mg", dailyValue: "0%" },
  { label: "Sodium", value: "0mg", dailyValue: "0%" },
  { label: "Total Carbohydrate", value: "27g", dailyValue: "10%" },
  { label: " ", value: "Total Sugars 27g", dailyValue: "10%", bold: false },
  { label: "", value: "Includes 0g Added Sugars", dailyValue: "0%", bold: false },
  { label: "Protein", value: "Less than 1g" },
];
const whiteNutrition = [
  { label: "Calories", value: "110", dailyValue: "10%" },
  { label: "Total Fat", value: "0g", dailyValue: "0%" },
  { label: "Cholesterol", value: "0mg", dailyValue: "0%" },
  { label: "Sodium", value: "0mg", dailyValue: "0%" },
  { label: "Total Carbohydrate", value: "28g", dailyValue: "9%" },
  { label: " ", value: "Total Sugars 28g", dailyValue: "10%", bold: false },
  { label: "", value: "Includes 0g Added Sugars", dailyValue: "0%", bold: false },
  { label: "Includes 0g Added Sugars", value: "0%" },
  { label: "Protein", value: "Less than 1g" },
];

// EU nutrition declarations (per 100 ml) from the Spanish back labels,
// written with Spanish decimal commas.
const roseNutritionEU: NutritionEU = {
  energy: "190 kJ / 45 kcal",
  fat: "0 g",
  saturates: "0 g",
  carbohydrate: "11,3 g",
  sugars: "11,3 g",
  protein: "< 0,5 g",
  salt: "< 0,01 g",
};
const whiteNutritionEU: NutritionEU = {
  energy: "195 kJ / 47 kcal",
  fat: "0 g",
  saturates: "0 g",
  carbohydrate: "11,6 g",
  sugars: "11,6 g",
  protein: "< 0,5 g",
  salt: "< 0,01 g",
};

type FactKey =
  | "factJuice" | "factCarbonateWater" | "factCarbonatedWater" | "factZeroSugars"
  | "factNoColors" | "factNoSweeteners" | "factNoAlcohol"
  | "factVolume" | "factTempranillo" | "factAiren" | "factNotConcentrate";

type ProductProps = {
  variant: "rose" | "white-grape";
  heading: string;
  label: { src: string; alt: string };
  blurbs: string[];
  facts: FactKey[];
  nutrition: typeof roseNutrition;
  nutritionEU: NutritionEU;
};

// Spelled out in full so Tailwind can see every class.
const VARIANT = {
  rose: { text: "text-rose", divide: "divide-rose/40 border-rose/40" },
  "white-grape": { text: "text-white-grape", divide: "divide-white-grape/50 border-white-grape/50" },
} as const;

/**
 * One flavour on the 8-column grid: the label in columns 1–3 (pinned while
 * the text scrolls past on larger screens), and in columns 5–8 the name,
 * description, ingredients list and nutrition panel.
 */
function Product({ variant, heading, label, blurbs, facts, nutrition, nutritionEU }: ProductProps) {
  const t = useTranslations("Beverages");
  const isSpanish = useLocale() === "es";
  const colors = VARIANT[variant];

  return (
    <section className="site-grid gap-y-10">
      <div className="col-span-4 md:col-span-3">
        <Reveal className="md:sticky md:top-28">
          <Image
            src={label.src}
            alt={label.alt}
            width={600}
            height={600}
            className="w-2/3 md:w-full h-auto rounded-full"
            priority={variant === "rose"}
          />
        </Reveal>
      </div>

      {/* A subgrid, so the ingredients and nutrition panel sit on page columns. */}
      <div className="col-span-4 md:col-start-5 grid grid-cols-subgrid gap-y-10 content-start">
        <Reveal className="col-span-4">
          <h2 className={`font-fisterra leading-[0.85] text-[clamp(3.5rem,8vw,8rem)] ${colors.text}`}>{heading}</h2>
          <div className="mt-6 flex flex-col gap-4 text-sm md:text-base leading-relaxed text-blue">
            {blurbs.map((text) => (
              <p key={text}><BrandText text={text} /></p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="col-span-4 xl:col-span-2">
          <ul className={`border-y divide-y font-fisterra text-lg leading-none ${colors.text} ${colors.divide}`}>
            {facts.map((key) => (
              <li key={key} className="py-2.5">{t(key)}</li>
            ))}
            <li className="py-3 text-2xl">{t("factSparkle")}</li>
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="col-span-4 xl:col-span-2 xl:justify-self-end">
          {/* Spanish site: EU nutrition declaration per 100 ml, as on the Spanish
              labels. English site: US Nutrition Facts per serving. */}
          {isSpanish ? (
            <NutritionTableEU values={nutritionEU} variant={variant} />
          ) : (
            <NutritionFacts nutrition={nutrition} variant={variant} />
          )}
        </Reveal>
      </div>
    </section>
  );
}

export default function BeveragesClient() {
  const t = useTranslations("Beverages");
  // Labels come in an English and a Spanish printing.
  const lang = useLocale() === "es" ? "es" : "en";

  return (
    <div className="flex flex-col gap-32 md:gap-48 pt-28 md:pt-40">
      {/* The page is just the two flavours, so the title is for screen readers and search only. */}
      <h1 className="sr-only">{t("title")}</h1>

      <Product
        variant="rose"
        heading={t("roseHeading")}
        label={{ src: `/labels/rose_${lang}.svg`, alt: t("roseLabelAlt") }}
        blurbs={[t("roseBlurb1"), t("roseBlurb2")]}
        facts={[
          "factJuice", "factCarbonateWater", "factZeroSugars", "factNoColors",
          "factNoSweeteners", "factNoAlcohol", "factVolume", "factTempranillo", "factNotConcentrate",
        ]}
        nutrition={roseNutrition}
        nutritionEU={roseNutritionEU}
      />

      <Product
        variant="white-grape"
        heading={t("whiteHeading")}
        label={{ src: `/labels/white_${lang}.svg`, alt: t("whiteLabelAlt") }}
        blurbs={[t("whiteBlurb1"), t("whiteBlurb2")]}
        facts={[
          "factJuice", "factCarbonatedWater", "factZeroSugars", "factNoColors",
          "factNoSweeteners", "factNoAlcohol", "factVolume", "factAiren", "factNotConcentrate",
        ]}
        nutrition={whiteNutrition}
        nutritionEU={whiteNutritionEU}
      />

      <PairingsGallery />
    </div>
  );
}
