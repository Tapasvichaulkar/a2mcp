import type { ReactNode } from "react";
import { Urbanist } from "next/font/google";
import { useLocale, useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"] });

function Icon({ className, children }: { className: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const trendPath = (
  <>
    <path d="M22 7l-8.5 8.5-5-5L2 17" />
    <path d="M16 7h6v6" />
  </>
);

// "id" finds the text in the "ImpactSection.stats" section of the JSON files.
// Numbers are written here, because French writes them differently.
type Stat = {
  id: "engagement" | "resolution" | "conversion" | "support";
  value: { en: string; fr: string };
  change: { en: string; fr: string };
  icon: ReactNode;
};

const stats: Stat[] = [
  {
    id: "engagement",
    value: { en: "3X", fr: "3X" },
    change: { en: "+4.2%", fr: "+4,2 %" },
    icon: trendPath,
  },
  {
    id: "resolution",
    value: { en: "90%", fr: "90 %" },
    change: { en: "80% faster", fr: "80 % plus rapide" },
    icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />,
  },
  {
    id: "conversion",
    value: { en: "45%", fr: "45 %" },
    change: { en: "$820 inc.", fr: "+820 $" },
    icon: (
      <>
        <path d="M3 3v16a2 2 0 0 0 2 2h16" />
        <path d="M8 17v-3" />
        <path d="M13 17V5" />
        <path d="M18 17V9" />
      </>
    ),
  },
  {
    id: "support",
    value: { en: "24/7", fr: "24/7" },
    change: { en: "Very High", fr: "Très élevé" },
    icon: (
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    ),
  },
];

export default function ImpactSection() {
  const t = useTranslations("ImpactSection");
  const lang = useLocale() === "fr" ? "fr" : "en";

  return (
    <section className={`${urbanist.className} w-full overflow-hidden bg-white py-10 sm:py-12 lg:py-16`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400 px-3 py-1 text-xs font-semibold tracking-wider text-violet-600 sm:text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-violet-600 ring-2 ring-violet-200 motion-reduce:animate-none" />
            {t("label")}
          </span>

          <h2 className="mt-4 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl md:text-4xl lg:text-5xl">
            {t("titleStart")}
            <br />
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t("titleHighlight")}
            </span>{" "}
            {t("titleEnd")}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            {t("description")}
          </p>
        </div>

        {/* Stat Cards */}
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">

          {stats.map((stat) => (
            <li
              key={stat.id}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-blue-200 bg-white p-5 shadow-[0_4px_16px_rgba(59,130,246,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(59,130,246,0.14)] motion-reduce:transition-none sm:p-5 lg:p-6"
            >
              {/* Background Icon */}
              <Icon className="pointer-events-none absolute right-3 top-3 h-16 w-16 text-blue-100 transition duration-300 group-hover:scale-110 group-hover:text-blue-200 sm:h-20 sm:w-20">
                {stat.icon}
              </Icon>

              <p className="relative text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                {t(`stats.${stat.id}.category`)}
              </p>

              <p className="relative mt-5 text-4xl font-bold leading-none text-slate-900 sm:text-5xl">
                {stat.value[lang]}
              </p>

              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                {t(`stats.${stat.id}.label`)}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 sm:mt-10">
                <span className="flex items-center gap-1.5 text-sm font-bold text-emerald-600">
                  <Icon className="h-4 w-4">{trendPath}</Icon>
                  {stat.change[lang]}
                </span>

                <span className="text-xs text-slate-400 sm:text-sm">
                  {t(`stats.${stat.id}.note`)}
                </span>
              </div>
            </li>
          ))}

        </ul>
      </div>
    </section>
  );
}