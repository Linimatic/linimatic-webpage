import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/lib/seo";

/** Natural width of public/images/brand/slogan-<locale>.svg; all three are 150 high. */
const widths: Record<Locale, number> = { da: 425, en: 558, de: 537 };

/** The company slogan as artwork (Gill Sans outlines, dark ink). Set the height through
    className; add `brightness-0 invert` for a white version on dark backgrounds.
    object-contain keeps the letters in proportion where the column is narrower. */
export function Slogan({ className }: { className: string }) {
  const t = useTranslations("hero");
  const locale = useLocale() as Locale;

  return (
    <Image
      src={`/images/brand/slogan-${locale}.svg`}
      alt={t("slogan")}
      width={widths[locale]}
      height={150}
      className={`w-auto object-contain object-left ${className}`}
    />
  );
}
