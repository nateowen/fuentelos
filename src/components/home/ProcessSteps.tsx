"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useTranslations } from "next-intl";

const STEPS = [
  { title: "harvestTitle", body: "harvestBody", icon: "/icons/Pruning Shears.svg", color: "#74AA7D", image: "/images/familia_delafuente.jpg" },
  { title: "juiceTitle", body: "juiceBody", icon: "/icons/AirenGrapes.svg", color: "#FEBE48", image: "/images/pressing-grapes.jpg" },
  { title: "carbonateTitle", body: "carbonateBody", icon: "/icons/RoseBottle.svg", color: "#EC5756", image: "/images/bottles.jpg" },
] as const;

const NEUTRAL = "#F4F1E3";
const ease = [0.22, 1, 0.36, 1] as const;
// Positions on the 8-column grid, as fractions of the full row width.
// Collapsed cards span columns 5–8; an open card's photo spans columns 5–6
// and its number + copy columns 1–4 (ending one gutter before the photo).
const COL_5 = "calc(50% + var(--gutter) / 2)";
const COLS_5_6 = "calc(25% - var(--gutter) * 3 / 4)";
const COLS_1_4 = "calc(50% - var(--gutter) / 2)";
// The title lives in columns 7–8 (right of the photo), less the card's inner
// padding, so long titles such as "Carbonatado y embotellado" wrap rather
// than running under the photo.
const TITLE_MAX = "calc(25% - var(--gutter) * 3 / 4 - 1.25rem)";
// Turns the coloured line icons the cream colour of the text on a filled card.
const ICON_ON_FILL = "brightness(0) invert(95%) sepia(6%) saturate(400%) hue-rotate(10deg)";
// Same filter chain as above but with no visible effect, so the two can tween.
const ICON_NATIVE = "brightness(1) invert(0%) sepia(0%) saturate(100%) hue-rotate(0deg)";

type Step = (typeof STEPS)[number];

function Heading() {
  const t = useTranslations("Home");
  return (
    <h2 className="font-fisterra text-blue leading-none text-[clamp(2.25rem,3.8vw,3.75rem)]">
      {t("processTitle")}
    </h2>
  );
}

function Card({ step, index, active }: { step: Step; index: number; active: boolean }) {
  const t = useTranslations("Home");
  const fade = { duration: 0.5, delay: active ? 0.35 : 0, ease };

  return (
    <div className="relative h-full min-h-0">
      {/* Box: collapsed = outlined on the right; open = filled, full width */}
      {/* A CSS transition (not motion) so `left` can tween between calc() grid lines. */}
      <div
        className="absolute inset-y-0 right-0 border-2 transition-[left,background-color] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          borderColor: step.color,
          left: active ? "0%" : COL_5,
          backgroundColor: active ? step.color : `${step.color}00`,
        }}
      />

      {/* Number + copy side by side at the top (open only). Keeping them on one
          row leaves the full card height for the copy, which matters for the
          longer Spanish text. */}
      <motion.div
        data-process-copy
        className="absolute inset-y-0 left-0 p-4 xl:p-5 flex items-start gap-4 xl:gap-5 text-neutral overflow-hidden"
        style={{ width: COLS_1_4 }}
        initial={false}
        animate={{ opacity: active ? 1 : 0, x: active ? 0 : -16 }}
        transition={fade}
        aria-hidden={!active}
      >
        {/* text-box trim removes the space above the capitals, so the number, the
            first line of copy and the photo all start on the same line. Fisterra
            reports a cap height shorter than its digits, so the number needs a
            further nudge down (measured: 0.37em) to line up with the rest. */}
        <span className="shrink-0 mt-[0.37em] font-fisterra text-3xl leading-none [text-box:trim-both_cap_alphabetic]">{index + 1}.</span>
        {/* Scales with screen height so the longer Spanish copy still fits on short laptop screens. */}
        <p className="text-[clamp(0.8125rem,1.65vh,0.95rem)] leading-snug [@media(max-height:750px)]:leading-tight [text-box:trim-both_cap_alphabetic]">{t(step.body)}</p>
      </motion.div>

      {/* Photo (open only) */}
      <motion.div
        className="absolute top-4 bottom-4 xl:top-5 xl:bottom-5 overflow-hidden"
        style={{ left: COL_5, width: COLS_5_6 }}
        initial={false}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.94 }}
        transition={fade}
      >
        <Image src={step.image} alt={t(step.title)} fill sizes="25vw" className="object-cover" />
      </motion.div>

      {/* Icon + title (always) */}
      <motion.div
        className="absolute top-4 right-4 xl:top-5 xl:right-5 h-[22%] max-h-20 aspect-square"
        initial={false}
        animate={{ filter: active ? ICON_ON_FILL : ICON_NATIVE }}
        transition={{ duration: 0.5, ease }}
      >
        <Image src={step.icon} alt="" fill className="object-contain object-right-top" />
      </motion.div>
      <motion.h3
        className="absolute bottom-4 right-4 xl:bottom-5 xl:right-5 font-fisterra leading-[0.95] text-right text-[clamp(1.5rem,2.3vw,2.25rem)]"
        style={{ maxWidth: TITLE_MAX }}
        initial={false}
        animate={{ color: active ? NEUTRAL : step.color }}
        transition={{ duration: 0.5, ease }}
      >
        {t(step.title)}
      </motion.h3>
    </div>
  );
}

/** Desktop: pinned for three screens of scroll, opening one step per screen. */
function PinnedSteps() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))));
  });

  return (
    <section ref={ref} className="relative hidden lg:block" style={{ height: `${STEPS.length * 100}svh` }}>
      {/* Extra bottom padding keeps the last card clear of the floating language button. */}
      <div className="pinned-frame flex flex-col pb-20 px-(--margin)">
        <Heading />
        <div className="flex-1 min-h-0 mt-10 [@media(max-height:850px)]:mt-6 [@media(max-height:750px)]:mt-4 grid grid-rows-[repeat(3,minmax(0,22rem))] gap-y-6 [@media(max-height:750px)]:gap-y-3 content-start">
          {STEPS.map((step, i) => (
            <Card key={step.title} step={step} index={i} active={i === active} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Mobile / tablet: each step stacked and open. */
function StackedSteps() {
  const t = useTranslations("Home");
  return (
    <section className="lg:hidden px-(--margin) py-16">
      <Heading />
      <div className="mt-8 flex flex-col gap-4">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.title}
            className="p-4 text-neutral"
            style={{ backgroundColor: step.color }}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="flex items-start justify-between">
              <span className="font-fisterra text-3xl leading-none">{i + 1}.</span>
              <div className="relative h-14 w-14">
                <Image src={step.icon} alt="" fill className="object-contain object-right-top" style={{ filter: ICON_ON_FILL }} />
              </div>
            </div>
            <div className="relative mt-4 aspect-[4/3] md:aspect-[16/9] overflow-hidden">
              <Image src={step.image} alt={t(step.title)} fill sizes="100vw" className="object-cover" />
            </div>
            <h3 className="mt-4 font-fisterra text-3xl leading-none text-right">{t(step.title)}</h3>
            <p className="mt-3 text-sm leading-snug">{t(step.body)}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default function ProcessSteps() {
  return (
    <>
      <PinnedSteps />
      <StackedSteps />
    </>
  );
}
