"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale } from "next-intl";
import { useLenis } from "lenis/react";
import { FiGlobe } from "react-icons/fi";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const STORAGE_KEY = "fuentelos:locale-chosen";
const ease = [0.22, 1, 0.36, 1] as const;

// The prompt is deliberately bilingual (it's shown before anyone has picked a
// language), so its copy lives here rather than in one locale's messages.
const LABELS: Record<Locale, string> = { en: "English", es: "Español" };

/**
 * First-visit language picker. Shown once per browser: choosing a language
 * switches to it, and closing the prompt keeps the current one. Either way the
 * decision is remembered, the prompt doesn't return, and a small floating
 * button in the bottom-right corner takes over for later changes.
 */
export default function LanguagePrompt() {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState(false);
  const [suggested, setSuggested] = useState<Locale>(routing.defaultLocale);
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();
  const firstButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(STORAGE_KEY) !== null;
    } catch {
      // Storage blocked (private mode etc.): just show the prompt.
    }
    if (seen) {
      setChosen(true);
      return;
    }
    setSuggested(navigator.language?.toLowerCase().startsWith("es") ? "es" : "en");
    // Let the hero animate in first.
    const timer = window.setTimeout(() => setOpen(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  // While open: freeze page scroll, move focus in, and close on Escape.
  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    lenis?.stop();
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    firstButton.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") choose(locale);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previousOverflow;
      lenis?.start();
      returnFocus.current?.focus();
    };
    // `choose` only reads values that are stable while the prompt is open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, lenis]);

  function choose(next: Locale) {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore: worst case the prompt shows again next visit.
    }
    setOpen(false);
    setChosen(true);
    if (next !== locale) router.replace(pathname, { locale: next });
  }

  // Suggested language first, so it's the default focus.
  const order: Locale[] = [suggested, ...routing.locales.filter((l) => l !== suggested)];

  return (
    <>
    <AnimatePresence>{chosen && !open && <LanguageButton locale={locale} onChoose={choose} />}</AnimatePresence>
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-blue/40 backdrop-blur-sm" onClick={() => choose(locale)} aria-hidden />

          <div className="site-grid relative w-full pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="language-prompt-title"
              className="pointer-events-auto col-span-4 md:col-start-3 md:col-span-4 relative bg-neutral text-blue p-6 md:p-10"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.7, ease }}
            >
              <button
                onClick={() => choose(locale)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-blue hover:text-rose transition-colors"
                aria-label="Close / Cerrar"
              >
                <span className="block w-5 h-0.5 bg-current rotate-45 absolute" />
                <span className="block w-5 h-0.5 bg-current -rotate-45 absolute" />
              </button>

              <p className="text-xs uppercase tracking-wide text-light-blue">Welcome · Bienvenidos</p>
              <h2 id="language-prompt-title" className="mt-4 font-fisterra leading-[0.95] text-[clamp(2rem,3.6vw,3.25rem)]">
                <span className="block">Choose your language</span>
                <span className="block text-light-blue">Elige tu idioma</span>
              </h2>

              <div className="mt-8 md:mt-10 grid grid-cols-2 gap-(--gutter)">
                {order.map((l, i) => (
                  <button
                    key={l}
                    ref={i === 0 ? firstButton : undefined}
                    onClick={() => choose(l)}
                    lang={l}
                    className={`font-fisterra text-xl md:text-2xl leading-none py-4 border-2 transition-colors duration-300 ${
                      l === suggested
                        ? "bg-rose border-rose text-neutral hover:bg-blue hover:border-blue"
                        : "border-blue text-blue hover:bg-blue hover:text-neutral"
                    }`}
                  >
                    {LABELS[l]}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}

/**
 * Floating language control, shown once a language has been chosen. It steps
 * aside while the footer's legal line (which sits in the same corner) is on
 * screen.
 */
function LanguageButton({ locale, onChoose }: { locale: Locale; onChoose: (l: Locale) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const legal = document.getElementById("footer-legal");
    if (!legal) return;
    const observer = new IntersectionObserver(([entry]) => {
      setAtFooter(entry.isIntersecting);
      if (entry.isIntersecting) setMenuOpen(false);
    });
    observer.observe(legal);
    return () => observer.disconnect();
  }, [pathname]);

  // Close the menu on Escape or a click anywhere outside it.
  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <motion.div
      ref={ref}
      className="fixed bottom-6 right-(--margin) z-40 flex flex-col items-end gap-2"
      initial={{ opacity: 0, y: 16 }}
      animate={atFooter ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.5, ease }}
      style={{ pointerEvents: atFooter ? "none" : undefined }}
      aria-hidden={atFooter || undefined}
    >
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            id="language-menu"
            className="bg-neutral border-2 border-blue flex flex-col min-w-36"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3, ease }}
          >
            {routing.locales.map((l) => (
              <li key={l}>
                <button
                  lang={l}
                  aria-current={l === locale ? "true" : undefined}
                  onClick={() => {
                    setMenuOpen(false);
                    onChoose(l);
                  }}
                  className={`w-full text-left px-4 py-2.5 font-fisterra text-lg leading-none transition-colors ${
                    l === locale ? "bg-blue text-neutral" : "text-blue hover:bg-blue/10"
                  }`}
                >
                  {LABELS[l]}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <button
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Change language / Cambiar idioma"
        aria-expanded={menuOpen}
        aria-controls="language-menu"
        className="flex items-center gap-2 bg-blue text-neutral px-3.5 py-2.5 text-xs uppercase tracking-wide shadow-lg hover:bg-rose transition-colors duration-300"
      >
        <FiGlobe className="w-4 h-4" aria-hidden />
        <span>{locale}</span>
      </button>
    </motion.div>
  );
}
