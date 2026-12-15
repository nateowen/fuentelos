"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useTranslations } from "next-intl";

const STEPS = [
  { key: "missionWord1", src: "/images/mission-slideshow/Relaxing.jpg" },
  { key: "missionWord2", src: "/images/mission-slideshow/Celebrations.jpeg" },
  { key: "missionWord3", src: "/images/mission-slideshow/Gatherings.jpg" },
  { key: "missionWord4", src: "/images/mission-slideshow/Cinema.jpg" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The section is STEPS.length screens tall with a pinned (sticky) frame inside.
 * As you scroll through it, each step adds its word to the list on the right
 * and wipes its photo up over the previous one.
 */
export default function MissionScroller() {
  const t = useTranslations("Home");
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))));
  });

  return (
    <section ref={ref} className="relative" style={{ height: `${STEPS.length * 100}svh` }}>
      <div className="sticky top-0 h-svh flex flex-col py-6">
        <div className="site-grid gap-y-3 pb-5 md:pb-10 md:items-baseline-last">
          <h2 className="col-span-4 md:col-span-3 lg:col-span-2 whitespace-nowrap font-fisterra text-blue leading-none text-[clamp(2.25rem,3.8vw,3.75rem)]">
            {t("missionTitle")}
          </h2>
          <p className="col-span-3 md:col-span-2 lg:col-start-3 md:justify-self-end md:max-w-[13rem] text-sm md:text-base leading-snug text-light-blue md:text-right">
            {t("missionLead")}
          </p>

          {/* Kept uppercase on purpose: the design uses Fisterra's swash "R" here. */}
          <p className="col-span-4 md:col-span-3 lg:col-start-5 lg:col-span-4 font-fisterra uppercase text-blue text-[clamp(1.1rem,1.7vw,1.6rem)] leading-tight md:text-right min-h-[2.5em] md:min-h-0">
            <AnimatePresence initial={false}>
              {STEPS.slice(0, active + 1).map((step, i) => (
                <motion.span
                  key={step.key}
                  layout="position"
                  className="inline-block whitespace-pre"
                  initial={{ opacity: 0, y: "0.6em" }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: "0.6em" }}
                  transition={{ duration: 0.6, ease }}
                >
                  {t(step.key)}
                  {i < STEPS.length - 1 ? ", " : ""}
                </motion.span>
              ))}
            </AnimatePresence>
          </p>
        </div>

        <div className="relative flex-1 min-h-0 overflow-hidden mx-(--margin)">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.key}
              className="absolute inset-0"
              style={{ zIndex: i }}
              initial={false}
              animate={{ clipPath: i <= active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
              transition={{ duration: 1.1, ease }}
            >
              <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{ scale: i === active ? 1 : 1.08 }}
                transition={{ duration: 1.6, ease }}
              >
                <Image
                  src={step.src}
                  alt={t(step.key)}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
