"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "@/i18n/navigation";

// Lenis keeps its own animated scroll position, so jump it back to the top
// on route changes instead of letting it glide from the previous page.
function ResetOnNavigate() {
  const lenis = useLenis();
  const pathname = usePathname();
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);
  return null;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.1 }}>
      <ResetOnNavigate />
      {children}
    </ReactLenis>
  );
}
