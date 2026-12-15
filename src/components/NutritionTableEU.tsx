import { useTranslations } from "next-intl";

/** Values per 100 ml, as printed on the EU back label. */
export type NutritionEU = {
  energy: string; // e.g. "190 kJ / 45 kcal"
  fat: string;
  saturates: string;
  carbohydrate: string;
  sugars: string;
  protein: string;
  salt: string;
};

const colorMap = {
  rose: "border-rose text-rose",
  "white-grape": "border-white-grape text-white-grape",
} as const;

/**
 * EU-format nutrition declaration ("Valores nutricionales", per 100 ml), the
 * counterpart of the US Nutrition Facts panel for the Spanish site. Styled to
 * match NutritionFacts so the two can swap in the same spot.
 */
export default function NutritionTableEU({
  values,
  variant,
}: {
  values: NutritionEU;
  variant: "rose" | "white-grape";
}) {
  const t = useTranslations("NutritionEU");

  // [label, value, indented sub-row?]
  const rows: [string, string, boolean][] = [
    [t("fat"), values.fat, false],
    [t("saturates"), values.saturates, true],
    [t("carbohydrate"), values.carbohydrate, false],
    [t("sugars"), values.sugars, true],
    [t("protein"), values.protein, false],
    [t("salt"), values.salt, false],
  ];

  return (
    <table
      className={`border-2 w-58 text-xs text-left border-separate border-spacing-0 p-1 ${colorMap[variant]}`}
      style={{ fontFamily: "var(--font-helvetica)" }}
    >
      <caption className="sr-only">{t("title")}</caption>
      <thead>
        <tr>
          <th scope="col" className="pb-1 border-b-8 text-[17px] font-bold leading-none uppercase">
            {t("title")}
          </th>
          <th scope="col" className="pb-1 border-b-8 text-right align-bottom font-bold whitespace-nowrap">
            {t("per100")}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row" className="py-1 border-b-4 font-bold">{t("energy")}</th>
          <td className="py-1 border-b-4 text-right font-bold whitespace-nowrap">{values.energy}</td>
        </tr>
        {rows.map(([label, value, sub], i) => (
          <tr key={label}>
            <th
              scope="row"
              className={`py-0.5 ${sub ? "pl-3 font-normal" : "font-bold"} ${i < rows.length - 1 ? "border-b" : ""}`}
            >
              {label}
            </th>
            <td className={`py-0.5 text-right whitespace-nowrap ${i < rows.length - 1 ? "border-b" : ""}`}>
              {value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
