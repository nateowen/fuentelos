"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import BrandText from "@/components/BrandText";
import { Link } from "@/i18n/navigation";

// Aspect ratios (width / height) keep the strip's rhythm of portrait frames
// with the odd wider one, as in the design.
const STRIP = [
  { src: "/images/hero-slideshow/Graduation.jpg", ratio: 2 / 3 },
  { src: "/images/hero-slideshow/Cheers.JPG", ratio: 2 / 3 },
  { src: "/images/hero-slideshow/Beach.jpeg", ratio: 3 / 4 },
  { src: "/images/hero-slideshow/Flower-Pot.jpeg", ratio: 2 / 3 },
  { src: "/images/hero-slideshow/In-the-Sand.jpeg", ratio: 2 / 3 },
  { src: "/images/hero-slideshow/People by Pool.jpg", ratio: 3 / 4 },
  { src: "/images/hero-slideshow/Shady-Day.jpg", ratio: 2 / 3 },
  { src: "/images/hero-slideshow/Characters.jpeg", ratio: 2 / 3 },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

// The small intro line and the link to the drinks. Rendered in one of two places depending on screen
// size (beside the headline on desktop, below it on phones).
function Intro({ className }: { className: string }) {
  const t = useTranslations("Home");
  return (
    <motion.div
      className={`leading-snug text-light-blue ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.6 }}
    >
      <p><BrandText text={t("heroIntro")} /></p>
      <Link
        href="/beverages"
        className="mt-3 inline-block text-blue underline underline-offset-4 hover:text-rose transition-colors duration-300"
      >
        {t("heroLink")}
      </Link>
    </motion.div>
  );
}

const display = "font-fisterra text-blue leading-[0.88] text-[clamp(2.75rem,6.6vw,6.5rem)]";

export default function Hero() {
  const t = useTranslations("Home");

  return (
    <section className="pt-28 md:pt-40">
      <div className="site-grid">
        <Intro className="hidden md:block md:col-span-2 md:pt-2" />
        <h1 className={`col-span-4 md:col-start-4 md:col-span-5 ${display}`}>
          {/* Each word group is its own line so they can rise in one after another. */}
          {t("heroTitleTop")
            .split("|")
            .map((line, i) => (
              <Line key={i} delay={0.1 + i * 0.12}>{line}</Line>
            ))}
          <span className="sr-only"> {t("heroTitleBottom")}</span>
        </h1>
      </div>

      <motion.div
        className="mt-5 overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.35, ease }}
        aria-hidden
      >
        <div className="marquee-track flex w-max">
          {[...STRIP, ...STRIP].map((img, i) => (
            <div
              key={i}
              // On phones the strip grows so the hero fills the screen: 28.75rem is
              // roughly the height of everything else in the hero.
              className="relative shrink-0 mr-1.5 h-[clamp(15rem,calc(100svh-28.75rem),28rem)] md:h-[clamp(15rem,28vw,26rem)]"
              style={{ aspectRatio: img.ratio }}
            >
              <Image
                src={img.src}
                alt=""
                fill
                sizes="(min-width: 768px) 20vw, 80vw"
                className="object-cover"
                priority={i < 5}
              />
            </div>
          ))}
        </div>
      </motion.div>

      <div className="site-grid mt-3">
        <p className={`col-span-4 md:col-start-3 md:col-span-6 text-right ${display}`} aria-hidden>
          <Line delay={0.5}>
            {t("heroTitleBottom")}
          </Line>
        </p>
        {/* On phones the intro sits under the headline instead of beside it. */}
        <Intro className="md:hidden col-span-3 mt-6" />
      </div>
    </section>
  );
}
