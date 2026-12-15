"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const INSTAGRAM_URL = "https://www.instagram.com/drinkfuentelos/";

const Navigation = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const barRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("Nav");

  const navItems = [
    { name: t("home"), href: "/" },
    { name: t("about"), href: "/about" },
    { name: t("beverages"), href: "/beverages" },
  ];

  // Hide the bar while scrolling down, bring it back on any scroll up.
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      if (y < lastScrollY.current || y < 100) setIsVisible(true);
      else if (y > lastScrollY.current) setIsVisible(false);
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const shown = isVisible || mobileOpen;

  // Publish how much of the screen the bar covers right now, so pinned sections
  // can keep their headings below it (see --nav-offset in globals.css).
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--nav-offset", shown ? `${bar.offsetHeight}px` : "0px");
    update();
    const observer = new ResizeObserver(update);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [shown]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-neutral transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        shown ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div ref={barRef} className="site-grid items-center py-5 md:py-6">
        <Link
          href="/"
          className="col-span-3 md:col-span-2 font-fisterra text-blue text-3xl md:text-[2.5rem] leading-none justify-self-start"
          onClick={() => setMobileOpen(false)}
        >
          FUENTELO&apos;S
        </Link>

        {/* One link per column (4–6) on large screens; on tablets the columns are
            too narrow for that, so the links start at column 4 and sit a gutter apart. */}
        <nav className="hidden md:flex lg:grid md:col-start-4 md:col-span-3 lg:grid-cols-3 gap-x-(--gutter)">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm uppercase tracking-wide text-blue hover:text-rose transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex md:col-start-7 md:col-span-2 justify-end">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-rose text-neutral font-fisterra text-lg leading-none px-5 py-3 hover:bg-blue transition-colors duration-300"
          >
            {t("followUs")}
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden col-start-4 justify-self-end flex flex-col justify-center items-center w-8 h-8 gap-1.5"
          aria-label={t("toggleMenu")}
          aria-expanded={mobileOpen}
        >
          <span className={`block w-6 h-0.5 bg-blue transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-blue transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-blue transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-(--margin) pb-8 pt-2 flex flex-col gap-5 border-b border-blue/15">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-fisterra text-4xl text-blue"
                onClick={() => setMobileOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start mt-2 bg-rose text-neutral font-fisterra text-lg leading-none px-5 py-3"
            >
              {t("followUs")}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
