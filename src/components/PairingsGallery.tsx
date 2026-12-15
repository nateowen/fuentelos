"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { useTranslations } from "next-intl";
import BrandText from "@/components/BrandText";

const PAIRINGS = [
  { key: "hummus", src: "/images/serving-suggestions/Assorted Hummus.jpg" },
  { key: "tapas", src: "/images/serving-suggestions/Assorted Tapas.jpg" },
  { key: "charcuterie", src: "/images/serving-suggestions/Charcuterie.jpg" },
  { key: "cheese", src: "/images/serving-suggestions/Cheese.jpg" },
  { key: "cheeses", src: "/images/serving-suggestions/Cheeses.jpg" },
  { key: "citrus", src: "/images/serving-suggestions/Citrus.jpg" },
  { key: "fruits", src: "/images/serving-suggestions/Fruits.jpg" },
  { key: "iceCream", src: "/images/serving-suggestions/Ice Cream.jpg" },
  { key: "mozzarella", src: "/images/serving-suggestions/Mozzarella.jpg" },
  { key: "pizza", src: "/images/serving-suggestions/Pizza.jpg" },
  { key: "prawns", src: "/images/serving-suggestions/Prawns.jpg" },
  { key: "pretzels", src: "/images/serving-suggestions/Pretzels and Grapes.jpg" },
  { key: "redVelvet", src: "/images/serving-suggestions/Red Velvet.jpg" },
  { key: "salmon", src: "/images/serving-suggestions/Salmon.jpg" },
  { key: "sardine", src: "/images/serving-suggestions/Sardine.jpg" },
  { key: "scallop", src: "/images/serving-suggestions/Scallop.jpg" },
] as const;

// Each card is three columns wide on phones and two on desktop, and cards are
// separated by one gutter, so every card edge lands on a grid line.
const CARD_WIDTH =
  "w-[calc((100vw-2*var(--margin)-3*var(--gutter))/4*3+2*var(--gutter))] md:w-[calc((100vw-2*var(--margin)-7*var(--gutter))/8*2+var(--gutter))]";

/**
 * Perfect Pairings: the section pins in place and vertical scrolling slides the
 * row of photos sideways, ending when the last card reaches the right margin.
 */
export default function PairingsGallery() {
  const t = useTranslations("Beverages");
  const tp = useTranslations("Pairings");
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const distanceMV = useMotionValue(0);

  // How far the row has to travel: its full width minus what already fits.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const d = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      setDistance(d);
      distanceMV.set(d);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [distanceMV]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, distanceMV], ([v, d]: number[]) => -v * d);

  return (
    <section
      ref={sectionRef}
      className="relative"
      // Pinned for exactly as much scroll as the row needs to travel.
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="pinned-frame flex flex-col [justify-content:safe_center] gap-8 md:gap-12 overflow-hidden pb-6">
        <div className="site-grid gap-y-4 md:items-baseline-last">
          <h2 className="col-span-4 font-fisterra text-blue leading-[0.95] text-[clamp(2.25rem,4.4vw,4.25rem)]">
            {t("pairingsTitle")}
          </h2>
          <p className="col-span-4 md:col-start-5 md:col-span-4 md:justify-self-end md:max-w-[30rem] text-sm md:text-base leading-snug text-light-blue md:text-right">
            <BrandText text={t("pairingsBody")} />
          </p>
        </div>

        <motion.div ref={trackRef} className="flex w-max gap-x-(--gutter) px-(--margin)" style={{ x }}>
          {PAIRINGS.map((item) => (
            <div key={item.key} className={`group relative shrink-0 aspect-[4/5] overflow-hidden ${CARD_WIDTH}`}>
              <Image
                src={item.src}
                alt={tp(item.key)}
                fill
                sizes="(min-width: 768px) 25vw, 75vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </div>
          ))}
        </motion.div>

        {/* Progress through the row */}
        <div className="site-grid">
          <div className="col-span-full h-px bg-blue/15 overflow-hidden">
            <motion.div className="h-full bg-blue origin-left" style={{ scaleX: scrollYProgress }} />
          </div>
        </div>
      </div>
    </section>
  );
}
