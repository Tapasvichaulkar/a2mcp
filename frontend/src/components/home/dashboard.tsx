"use client";

import { useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";

const GRADIENT = "bg-[linear-gradient(90deg,#7c3aed,#06b6d4)] bg-clip-text text-transparent";

function Icon({ children, className = "h-4 w-4" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

const I = {
  pulse: <path d="M3 12h4l3-8 4 16 3-8h4" />,
  refresh: (
    <>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </>
  ),
  bot: (
    <>
      <rect x="4" y="9" width="16" height="11" rx="3" />
      <path d="M12 9V5M10 4h4M9 14v1M15 14v1" />
    </>
  ),
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  trend: (
    <>
      <path d="m3 17 6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
};

// "id" finds the text in the "A2mcpDashboard.stats" section of the JSON files
const STATS = [
  { id: "activeAgents", value: { en: "12", fr: "12" }, delta: { en: "+3", fr: "+3" }, icon: I.bot },
  { id: "mcpCalls", value: { en: "28.4K", fr: "28,4 k" }, delta: { en: "+12%", fr: "+12 %" }, icon: I.zap },
  { id: "avgResponse", value: { en: "1.4s", fr: "1,4 s" }, delta: { en: "-0.2s", fr: "-0,2 s" }, icon: I.trend },
  { id: "successRate", value: { en: "99.1%", fr: "99,1 %" }, delta: { en: "+0.4%", fr: "+0,4 %" }, icon: I.check },
] as const;

type Status = "running" | "queued" | "completed";

const STATUS_STYLE: Record<Status, { pill: string; dot: string }> = {
  running: { pill: "bg-green-50 text-green-700", dot: "bg-green-500" },
  queued: { pill: "bg-amber-50 text-amber-700", dot: "bg-amber-400" },
  completed: { pill: "bg-indigo-50 text-indigo-700", dot: "bg-indigo-500" },
};

// "id" finds the name and type in the "A2mcpDashboard.agents" section of the JSON files
const AGENTS: {
  id: "support" | "compliance" | "data" | "workforce";
  status: Status;
  calls: number;
  success: number;
  seconds: number;
}[] = [
  { id: "support", status: "running", calls: 847, success: 99.2, seconds: 1.2 },
  { id: "compliance", status: "running", calls: 234, success: 100, seconds: 0.8 },
  { id: "data", status: "queued", calls: 0, success: 97.8, seconds: 2.1 },
  { id: "workforce", status: "completed", calls: 1204, success: 98.5, seconds: 1.5 },
];

const COLUMNS = ["agent", "type", "status", "mcpCalls", "success", "avgTime"] as const;

export default function A2mcpDashboard() {
  const t = useTranslations("A2mcpDashboard");
  const lang = useLocale() === "fr" ? "fr" : "en";
  const [syncing, setSyncing] = useState(false);

  // French writes numbers as "99,2 %" and "1,2 s"
  const num = (n: number) => n.toLocaleString(lang === "fr" ? "fr-FR" : "en-US");
  const space = lang === "fr" ? "\u00a0" : "";

  const sync = () => {
    if (syncing) return;
    setSyncing(true);
    setTimeout(() => setSyncing(false), 900);
  };

  return (
    <section className="bg-white px-3 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="grid items-end gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500 px-3 py-1 text-[11px] font-semibold tracking-wide text-violet-700 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
              {t("dashboard")}
            </span>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {t("titleStart")} <span className={GRADIENT}>{t("titleHighlight1")}</span>
              <br />
              {t("titleMiddle")} <span className={GRADIENT}>{t("titleHighlight2")}</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-500 sm:text-base lg:justify-self-end">
            {t("description")}
          </p>
        </div>

        {/* Control center card */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-30px_rgba(79,70,229,0.25)] sm:mt-10 sm:rounded-3xl">
          {/* Card header */}
          <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/60 px-3 py-3 sm:gap-3 sm:px-4 sm:py-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white sm:h-9 sm:w-9">
              <Icon>{I.pulse}</Icon>
            </span>
            <p className="min-w-0 text-sm font-medium leading-tight text-slate-900 sm:text-base">{t("controlCenter")}</p>
            <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-green-100 bg-green-50 px-2.5 py-0.5 text-[11px] text-green-700">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              {t("live")}
            </span>
            <p className="ml-auto hidden text-right text-xs text-slate-500 sm:block">
              {t("lastSync")} {t("justNow")}
            </p>
            <button
              type="button"
              onClick={sync}
              aria-label={t("refreshData")}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-indigo-500 sm:h-9 sm:w-9 max-sm:ml-auto`}
            >
              <Icon className={`h-4 w-4 ${syncing ? "animate-spin motion-reduce:animate-none" : ""}`}>{I.refresh}</Icon>
            </button>
          </div>

          {/* Stats */}
          <dl className="grid grid-cols-2 divide-slate-100 border-b border-slate-100 lg:grid-cols-4 lg:divide-x">
            {STATS.map((s, i) => (
              <div
                key={s.id}
                className={`p-4 sm:p-6 ${i % 2 === 0 ? "border-r border-slate-100 lg:border-r-0" : ""} ${
                  i < 2 ? "border-b border-slate-100 lg:border-b-0" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <dt className="min-w-0 break-words text-[11px] uppercase tracking-wide text-slate-500 sm:text-xs">
                    {t(`stats.${s.id}`)}
                  </dt>
                  <span className="text-indigo-600">
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4">{s.icon}</Icon>
                  </span>
                </div>
                <dd className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">{s.value[lang]}</dd>
                <p className="mt-1 text-[11px] text-green-600 sm:text-xs">
                  {s.delta[lang]} {t("stats.thisWeek")}
                </p>
              </div>
            ))}
          </dl>

          {/* Table (scrolls sideways on small screens) */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-slate-500 sm:text-xs">
                  {COLUMNS.map((column) => (
                    <th key={column} scope="col" className="px-4 py-3 font-normal first:pl-4 sm:px-4 sm:py-4">
                      {t(`table.${column}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {AGENTS.map((a) => (
                  <tr key={a.id} className="text-slate-700">
                    <td className="px-4 py-3 sm:px-4 sm:py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                          <Icon className="h-4 w-4">{I.bot}</Icon>
                        </span>
                        <span className="whitespace-nowrap font-medium text-slate-900">{t(`agents.${a.id}.name`)}</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-600 sm:px-4">{t(`agents.${a.id}.type`)}</td>
                    <td className="px-4 py-3 sm:px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs ${STATUS_STYLE[a.status].pill}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${STATUS_STYLE[a.status].dot}`} />
                        {t(`statuses.${a.status}`)}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900 sm:px-4">{num(a.calls)}</td>
                    <td className="px-4 py-3 sm:px-4">
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100 sm:w-20">
                          <span
                            className="block h-full rounded-full bg-indigo-600"
                            style={{ width: `${a.success}%` }}
                          />
                        </span>
                        <span className="whitespace-nowrap text-xs text-slate-500">
                          {num(a.success)}
                          {space}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600 sm:px-4">
                      <span className="whitespace-nowrap">
                        {num(a.seconds)}
                        {space}s
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}