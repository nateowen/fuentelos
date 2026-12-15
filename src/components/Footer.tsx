import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import BrandText from "@/components/BrandText";
import Reveal from "@/components/Reveal";

const FOOTER_IMAGES = [
  "/images/bottles.jpg",
  "/images/familia_delafuente.jpg",
  "/images/pressing-grapes.jpg",
  "/images/malaga.jpg",
];

const linkClass = "uppercase hover:text-rose transition-colors";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="w-full min-h-svh flex flex-col justify-end pt-24 pb-6 text-blue">
      <Reveal className="site-grid">
        <p className="col-span-full font-fisterra leading-[0.85] text-[clamp(3.5rem,7.5vw,7rem)]">
          <BrandText text="FUENTELO'S™" />
        </p>
      </Reveal>

      <div className="site-grid mt-6 gap-y-12">
        <div className="col-span-4 md:col-span-3 grid grid-cols-2">
          {FOOTER_IMAGES.map((src, i) => (
            <div key={i} className="relative aspect-square overflow-hidden">
              <Image src={src} alt="" fill sizes="(min-width: 768px) 19vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>

        {/* Links at the top; legal line pinned to the bottom of the photo grid. */}
        <div className="col-span-4 md:col-start-5 flex flex-col justify-between gap-12">
          <div className="flex flex-col gap-10">
            <div>
              <h3 className="uppercase text-xl md:text-2xl tracking-wide">
                <BrandText text={t("discover")} />
              </h3>
              <ul className="mt-3 flex flex-col gap-1 text-sm text-light-blue">
                <li><Link href="/about" className={linkClass}>{t("about")}</Link></li>
                <li><Link href="/beverages" className={linkClass}>{t("beverages")}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="uppercase text-xl md:text-2xl tracking-wide">{t("getInTouch")}</h3>
              <ul className="mt-3 flex flex-col gap-1 text-sm text-light-blue">
                <li>
                  <a href="https://www.instagram.com/drinkfuentelos/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {t("instagram")}
                  </a>
                </li>
                <li><Link href="/about#contact" className={linkClass}>{t("distributor")}</Link></li>
              </ul>
            </div>
          </div>

          {/* The floating language button hides while this line is on screen. */}
          <div id="footer-legal" className="flex justify-between gap-4 text-[0.65rem] leading-none uppercase tracking-wide text-light-blue">
            <span>{t("rights")}</span>
            {/* TODO: link once a privacy policy page exists */}
            <span>{t("privacy")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
