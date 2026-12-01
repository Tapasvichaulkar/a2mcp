import { Urbanist } from "next/font/google";
import { useTranslations } from "next-intl";
import {
  Check,
  Grid3x3,
  MessageCircle,
  Shield,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";

const urbanist = Urbanist({ subsets: ["latin"] });

/* ------------------------------ Charts ------------------------------ */

const chartTitle = "text-sm font-bold text-slate-900 sm:text-[15px]";

function ResolutionChart() {
  const t = useTranslations("Solutions.items.customerSupport");

  const legend = [
    { label: t("instantResolution"), color: "bg-[#4343d8]" },
    { label: t("manualSupport"), color: "bg-[#8222ff]" },
  ];

  return (
    <>
      <h4 className={chartTitle}>{t("chartTitle")}</h4>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
        <svg
          viewBox="0 0 80 80"
          className="h-16 w-16 shrink-0 sm:h-[72px] sm:w-[72px]"
          role="img"
          aria-label={`${t("instantResolution")} / ${t("manualSupport")}`}
        >
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="#4343d8"
            strokeWidth="12"
          />
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="#8222ff"
            strokeWidth="12"
            pathLength="100"
            strokeDasharray="25 75"
            transform="rotate(-55 40 40)"
          />
        </svg>

        <ul className="space-y-1.5 text-xs text-slate-600 sm:text-sm">
          {legend.map(({ label, color }) => (
            <li key={label} className="flex items-center gap-1.5">
              <span
                aria-hidden
                className={`h-2 w-2 shrink-0 rounded-full ${color}`}
              />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function FunnelChart() {
  const t = useTranslations("Solutions.items.salesAssistant");

  const bars = [
    "w-full bg-[#4343d8]",
    "w-[77%] bg-[#5b5fef]",
    "w-[53.5%] bg-[#8222ff]",
    "w-[28%] bg-[#06b6d4]",
  ];

  return (
    <>
      <h4 className={chartTitle}>{t("chartTitle")}</h4>

      <div
        className="mt-3 space-y-1.5"
        role="img"
        aria-label={t("chartTitle")}
      >
        {bars.map((bar, index) => (
          <div key={index} className={`h-3.5 rounded-sm ${bar}`} />
        ))}
      </div>
    </>
  );
}

function StockoutChart() {
  const t = useTranslations("Solutions.items.businessInsights");

  return (
    <>
      <h4 className={chartTitle}>{t("chartTitle")}</h4>

      <svg
        viewBox="0 0 292 82"
        className="mt-2 h-auto w-full"
        fill="none"
        role="img"
        aria-label={t("chartTitle")}
      >
        <path
          d="M2 71C40 70 75 64 105 48C130 33 150 18 177 17C198 17 205 23 228 23.5C250 24 268 19 287 11"
          stroke="#4343d8"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path
          d="M3 77C45 76 80 69 115 55C145 43 165 29 192 29C210 29 215 32 230 32C252 31 270 26 287 20"
          stroke="#06b6d4"
          strokeWidth="2"
          strokeDasharray="6 5"
        />

        <circle cx="278" cy="9" r="5.5" fill="#a855f7" />
      </svg>
    </>
  );
}

function ComplianceChart() {
  const t = useTranslations("Solutions.items.complianceOps");

  const scores = [
    { label: t("auditingScore"), value: 100, color: "bg-[#4343d8]" },
    { label: t("automation"), value: 100, color: "bg-[#8222ff]" },
  ];

  return (
    <div className="space-y-3 text-xs font-semibold text-slate-900">
      {scores.map(({ label, value, color }) => (
        <div key={label}>
          <p>
            {label}: {value}%
          </p>

          <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${color}`}
              style={{ width: `${value}%` }}
            />
          </div>
        </div>
      ))}

      <p className="font-medium text-slate-700">{t("zeroErrors")}</p>
    </div>
  );
}

/* ------------------------------ Content ----------------------------- */

type SolutionKey =
  | "customerSupport"
  | "salesAssistant"
  | "businessInsights"
  | "complianceOps";

type Solution = {
  key: SolutionKey;
  icon: LucideIcon;
  Chart: () => React.JSX.Element;
};

const solutions: Solution[] = [
  { key: "customerSupport", icon: MessageCircle, Chart: ResolutionChart },
  { key: "salesAssistant", icon: UserRound, Chart: FunnelChart },
  { key: "businessInsights", icon: Grid3x3, Chart: StockoutChart },
  { key: "complianceOps", icon: Shield, Chart: ComplianceChart },
];

/* ------------------------------ Points ------------------------------ */

function Point({
  good,
  text,
}: {
  good: boolean;
  text: string;
}) {
  const t = useTranslations("Solutions");
  const Icon = good ? Check : X;

  return (
    <li className="flex items-start gap-2">
      <span
        aria-hidden
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          good
            ? "bg-blue-50 text-blue-500"
            : "bg-red-50 text-red-400"
        }`}
      >
        <Icon className="h-3 w-3" strokeWidth={2.5} />
      </span>

      <span className="min-w-0">
        <span className="sr-only">
          {good ? t("benefitLabel") : t("problemLabel")}
        </span>
        {text}
      </span>
    </li>
  );
}

/* ------------------------------ Section ----------------------------- */

export default function Solutions() {
  const t = useTranslations("Solutions");

  return (
    <section
      className={`${urbanist.className} bg-white py-10 sm:py-12 lg:py-14`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">

        {/* Section Label */}
        <p className="inline-flex items-center gap-2 rounded-full border border-violet-500/70 py-1.5 pl-3 pr-3.5 text-xs font-semibold tracking-[0.06em] text-violet-600 sm:text-sm">
          <span
            aria-hidden
            className="h-2 w-2 shrink-0 rounded-full bg-violet-600 ring-4 ring-violet-200/70"
          />
          {t("label")}
        </p>

        {/* Main Heading */}
        <h2 className="mt-5 text-[clamp(1.8rem,4vw,3rem)] font-bold leading-[1.12] text-[#0f172a] sm:mt-6 lg:leading-tight">
          <span className="block">{t("heading")}</span>

          <span className="block w-fit bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text pb-1 text-transparent">
            {t("highlight")}
          </span>
        </h2>

        {/* Solution Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 rounded-[22px] border border-[#e8ecf7] bg-[#fbfcff] p-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 sm:p-6 lg:gap-6 lg:p-7 xl:grid-cols-4 xl:gap-5 xl:p-8">

          {solutions.map(({ key, icon: Icon, Chart }) => (
            <article
              key={key}
              className="flex min-w-0 flex-col rounded-xl p-2 transition-transform duration-300 motion-safe:hover:-translate-y-1.5"
            >
              {/* Icon */}
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f1f4f9] text-slate-600 sm:h-12 sm:w-12">
                <Icon
                  aria-hidden
                  className="h-5 w-5"
                  strokeWidth={1.75}
                />
              </div>

              {/* Title */}
              <h3 className="mt-4 text-xl font-bold leading-tight text-[#0f172a] sm:mt-5">
                {t(`items.${key}.title`)}
              </h3>

              {/* Benefits and Problems */}
              <ul className="mb-6 mt-4 space-y-3 text-sm leading-relaxed text-slate-600 sm:mb-7 sm:mt-5">
                <Point good text={t(`items.${key}.benefit`)} />
                <Point good={false} text={t(`items.${key}.problem`)} />
              </ul>

              {/* Chart */}
              <div className="mt-auto rounded-xl border border-slate-100 bg-white p-3 shadow-[0_4px_20px_-6px_rgba(30,41,90,0.1)] sm:p-4">
                <Chart />
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}