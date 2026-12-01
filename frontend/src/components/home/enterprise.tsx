import type { ReactNode } from "react";
import { Urbanist } from "next/font/google";
import { useLocale, useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"] });

function Shield({ children }: { children: ReactNode }) {
  return (
    <div className="absolute left-1/2 top-1/2 h-28 w-24 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_12px_rgba(124,58,237,0.25)]">
      <svg viewBox="0 0 100 115" className="h-full w-full" aria-hidden="true">
        <path d="M50 3 L95 19 V55 C95 83 76 101 50 112 C24 101 5 83 5 55 V19 Z" className="fill-violet-300 stroke-violet-400" strokeWidth="3" />
        <path d="M50 13 L85 26 V55 C85 76 71 91 50 101 C29 91 15 76 15 55 V26 Z" className="fill-violet-200" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
}

function Bubble({
  emoji,
  className,
  label,
  delay = 0,
}: {
  emoji: string;
  className: string;
  label?: string;
  delay?: number;
}) {
  return (
    <div className={`absolute flex ${label ? "w-[4.5rem]" : "w-16"} flex-col items-center ${className}`}>
      <span
        aria-hidden="true"
        className="flex h-8 w-8 animate-bounce items-center justify-center rounded-full bg-violet-100 text-base shadow-md ring-1 ring-violet-200 [animation-duration:3s] motion-reduce:animate-none"
        style={{ animationDelay: `${delay}s` }}
      >
        {emoji}
      </span>
      {label && (
        <span className="mt-1 text-center text-[9px] font-semibold leading-tight text-slate-800">
          {label}
        </span>
      )}
    </div>
  );
}

function PrivacyArt() {
  return (
    <div className="relative h-full w-full max-w-56">
      <Shield>
        <span className="text-4xl">🔒</span>
      </Shield>
      <Bubble emoji="🌐" className="left-0 top-12" />
      <Bubble emoji="☁️" className="left-2 top-24" delay={0.5} />
      <Bubble emoji="🗄️" className="left-4 top-36" delay={1} />
      <Bubble emoji="🔍" className="right-0 top-12" delay={0.8} />
      <Bubble emoji="💾" className="right-2 top-24" delay={0.3} />
      <Bubble emoji="🔗" className="right-4 top-36" delay={1.3} />
    </div>
  );
}

function ComplianceArt() {
  const t = useTranslations("EnterpriseSection.artLabels");

  return (
    <div className="relative h-full w-full max-w-64">
      <div className="absolute inset-x-10 inset-y-8 rounded-[50%] border border-violet-300" />
      <Shield>
        <span className="text-base font-bold text-violet-800">{t("gdpr")}</span>
        <span className="mt-1 text-base font-bold leading-none text-violet-800">{t("soc2")}</span>
        <span className="text-xs font-bold text-violet-800">{t("typeII")}</span>
      </Shield>
      <Bubble emoji="📄" label={t("auditLogs")} className="left-0 top-5" />
      <Bubble emoji="📘" label={t("securityPolicies")} className="right-0 top-5" delay={0.5} />
      <Bubble emoji="⚙️" label={t("vendorAssessments")} className="bottom-2 left-0" delay={1} />
      <Bubble emoji="🗄️" label={t("regulatoryData")} className="bottom-2 right-0" delay={1.5} />
    </div>
  );
}

function OversightArt() {
  const t = useTranslations("EnterpriseSection.artLabels");
  const tag = "max-w-[4.5rem] text-center text-[9px] font-bold leading-tight text-slate-700";

  return (
    <div className="relative h-full w-full max-w-64">
      <div className="absolute left-0 top-8 flex flex-col items-center gap-1">
        <span className={tag}>{t("aiPaths")}</span>
        <span className="rounded-lg bg-violet-100 px-2 py-1 text-xs shadow">📄↔️🗄️</span>
      </div>

      <div className="absolute right-0 top-8 flex flex-col items-center gap-1">
        <span className={tag}>{t("humanPaths")}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-base shadow">
          👤
        </span>
      </div>

      <div className="absolute left-1/2 top-2 flex h-24 w-24 -translate-x-1/2 flex-col items-center justify-center rounded-xl border-[3px] border-violet-300 bg-gradient-to-br from-indigo-500 to-violet-600 p-1 text-center text-white shadow-lg sm:top-6">
        <span className="text-xl">🤖</span>
        <span className="mt-1 text-[8px] font-bold uppercase leading-tight">
          {t("humanOverride")}
        </span>
      </div>

      <div className="absolute bottom-4 left-1/2 flex w-36 -translate-x-1/2 flex-col items-center rounded-xl border-b-4 border-indigo-300 bg-indigo-100 py-2 shadow-xl">
        <span className="animate-pulse rounded-full bg-violet-600 px-4 py-1 text-[10px] font-bold text-white shadow-md ring-4 ring-violet-200 motion-reduce:animate-none">
          {t("approve")}
        </span>
        <span className="mt-2 text-[8px] font-bold tracking-wide text-slate-700">
          {t("decisionPoint")}
        </span>
      </div>
    </div>
  );
}

// These names find the text in the "EnterpriseSection.cards" section of the JSON files
type Stat = {
  icon: string;
  value: number; // percent
  id:
    | "privacy.stats.retention"
    | "privacy.stats.privateLlm"
    | "compliance.stats.incidents"
    | "compliance.stats.regulatory"
    | "oversight.stats.criticalActions"
    | "oversight.stats.approval";
};

type Card = {
  id: "privacy" | "compliance" | "oversight";
  icon: string;
  tint: string;
  art: ReactNode;
  stats: [Stat, Stat];
};

const cards: Card[] = [
  {
    id: "privacy",
    icon: "💻",
    tint: "to-indigo-50/80",
    art: <PrivacyArt />,
    stats: [
      { icon: "🚫", value: 0, id: "privacy.stats.retention" },
      { icon: "🛡️", value: 100, id: "privacy.stats.privateLlm" },
    ],
  },
  {
    id: "compliance",
    icon: "🛡️",
    tint: "to-emerald-50/80",
    art: <ComplianceArt />,
    stats: [
      { icon: "🚫", value: 0, id: "compliance.stats.incidents" },
      { icon: "🛡️", value: 100, id: "compliance.stats.regulatory" },
    ],
  },
  {
    id: "oversight",
    icon: "🌐",
    tint: "to-blue-50/80",
    art: <OversightArt />,
    stats: [
      { icon: "🚫", value: 0, id: "oversight.stats.criticalActions" },
      { icon: "🛡️", value: 100, id: "oversight.stats.approval" },
    ],
  },
];

export default function EnterpriseSection() {
  const t = useTranslations("EnterpriseSection");
  // French puts a space before "%"
  const percent = useLocale() === "fr" ? "\u00a0%" : "%";

  return (
    <section
      className={`${urbanist.className} relative isolate w-full overflow-hidden bg-slate-50/50 py-10 sm:py-12 lg:py-16`}
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-72 w-1/2 rounded-full bg-indigo-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-72 w-72 rounded-full bg-sky-200/60 blur-3xl" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400 px-3 py-1 text-xs font-semibold tracking-wider text-violet-600 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
            {t("label")}
          </span>

          <h2 className="mt-4 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl xl:text-5xl">
            {t("titleStart")}{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t("titleHighlight")}
            </span>
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            {t("description")}
          </p>
        </div>

        {/* Responsive Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.id}
              className={`flex min-w-0 flex-col rounded-2xl border border-white bg-gradient-to-br from-white ${card.tint} p-4 shadow-[0_12px_30px_rgba(30,41,59,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(79,70,229,0.14)] sm:p-5 lg:p-6`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-800 sm:text-xl">
                  {t(`cards.${card.id}.title`)}
                </h3>

                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-lg"
                >
                  {card.icon}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-5 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl border border-white bg-slate-50/80 sm:h-48"
              >
                {card.art}
              </div>

              <p className="mt-5 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {t(`cards.${card.id}.text`)}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-2 border-t border-slate-200/60 pt-4">
                {card.stats.map((stat) => (
                  <div key={stat.id} className="flex min-w-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm"
                    >
                      {stat.icon}
                    </span>

                    <div className="flex min-w-0 flex-col-reverse">
                      <dt className="break-words text-[9px] font-bold uppercase leading-tight tracking-wide text-slate-400 sm:text-[10px]">
                        {t(`cards.${stat.id}`)}
                      </dt>
                      <dd className="text-lg font-bold text-slate-900 sm:text-xl">
                        {stat.value}
                        {percent}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}