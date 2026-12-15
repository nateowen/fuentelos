"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";

// Distance from the viewport edge to the start of the site grid's column 2
// (page margin + one column + one gutter).
function measureInset(el: HTMLElement) {
  const styles = getComputedStyle(document.documentElement);
  const rem = parseFloat(styles.fontSize) || 16;
  const margin = parseFloat(styles.getPropertyValue("--margin")) * rem;
  const gutter = parseFloat(styles.getPropertyValue("--gutter")) * rem;
  const cols = window.matchMedia("(min-width: 48rem)").matches ? 8 : 4;
  const width = el.clientWidth;
  const column = (width - margin * 2 - gutter * (cols - 1)) / cols;
  return margin + column + gutter;
}

/**
 * A full-bleed image that starts inset to the grid (columns 2–7 on desktop)
 * and opens out to the full viewport width as its top edge scrolls up to the
 * top of the screen.
 */
export default function ExpandingImage({
  src,
  alt,
  className = "h-[60svh] md:h-[92svh]",
  imageClassName = "object-cover",
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inset = useMotionValue(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => inset.set(measureInset(el));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [inset]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  const clipPath = useTransform([scrollYProgress, inset], ([v, start]: number[]) => {
    const t = Math.min(1, Math.max(0, (v - 0.15) / 0.75));
    const side = start * (1 - t);
    return `inset(0px ${side}px 0px ${side}px)`;
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);

  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`}>
      <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath }}>
        <motion.div className="absolute inset-0" style={{ scale }}>
          <Image src={src} alt={alt} fill sizes="100vw" className={imageClassName} />
        </motion.div>
      </motion.div>
    </div>
  );
}
