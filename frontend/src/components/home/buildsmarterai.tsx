"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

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
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  cpu: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" />
    </>
  ),
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    </>
  ),
  branch: (
    <>
      <path d="M6 3v12" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 10 5-10 5L2 7l10-5z" />
      <path d="m2 12 10 5 10-5" />
      <path d="m2 17 10 5 10-5" />
    </>
  ),
  refresh: (
    <>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
};

// "id" finds the text in the "BuildSmarterAI" section of the JSON files
const FEATURES = [
  { id: "workflow", icon: I.branch },
  { id: "templates", icon: I.layers },
  { id: "testing", icon: I.refresh },
] as const;

type NodeDef = {
  id: "dataInput" | "aiCore" | "delivery" | "toolCalls";
  icon: ReactNode;
  x: number; // center, % of canvas width
  y: number; // center, % of canvas height
  core?: boolean;
  tone?: string;
};

const NODES: NodeDef[] = [
  { id: "dataInput", icon: I.database, x: 16, y: 46 },
  { id: "aiCore", icon: I.cpu, x: 50, y: 28, core: true },
  { id: "delivery", icon: I.zap, x: 84, y: 46, tone: "text-cyan-600" },
  { id: "toolCalls", icon: I.gear, x: 49, y: 76 },
];

export default function BuildSmarterAI() {
  const t = useTranslations("BuildSmarterAI");

  return (
    <section className="bg-white px-3 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Left: copy */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500 px-3 py-1 text-[11px] font-semibold tracking-wide text-violet-700 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
            {t("brandLabel")}
          </span>

          <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            {t("titleStart")} <span className={GRADIENT}>{t("titleHighlight1")}</span>
            <br />
            {t("titleMiddle")} <span className={GRADIENT}>{t("titleHighlight2")}</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
            {t("description")}
          </p>

          <ul className="mt-6 space-y-4 sm:mt-8">
            {FEATURES.map((f) => (
              <li key={f.id} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5">{f.icon}</Icon>
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900 sm:text-base">{t(`features.${f.id}.title`)}</p>
                  <p className="text-xs text-slate-600 sm:text-sm">{t(`features.${f.id}.text`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: canvas window */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-25px_rgba(79,70,229,0.3)] sm:rounded-3xl">
          {/* Title bar */}
          <div className="flex items-center gap-3 border-b border-slate-100 px-3 py-3 sm:px-5 sm:py-4">
            <div className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-red-300 sm:h-3 sm:w-3" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-300 sm:h-3 sm:w-3" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-300 sm:h-3 sm:w-3" />
            </div>
            <p className="min-w-0 flex-1 text-center text-[11px] text-slate-700 sm:text-xs">
              {t("builderTitle")}
            </p>
            <div className="flex gap-1.5">
              {[I.layers, I.refresh].map((ic, i) => (
                <span
                  key={i}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 sm:h-7 sm:w-7"
                >
                  <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5">{ic}</Icon>
                </span>
              ))}
            </div>
          </div>

          {/* Canvas */}
          <div className="relative aspect-[6/5] w-full bg-slate-50/60 bg-[radial-gradient(circle,#c7d2fe_1.2px,transparent_1.2px)] bg-[size:20px_20px] sm:aspect-[7/4]">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full text-indigo-300"
              aria-hidden
            >
              {[
                [16, 46, 50, 28],
                [50, 28, 84, 46],
                [84, 46, 49, 76],
                [49, 76, 16, 46],
              ].map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>

            {NODES.map((n) => (
              <div
                key={n.id}
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl p-2 sm:p-3 ${
                  n.core
                    ? "w-[30%] bg-indigo-600 text-white shadow-[0_12px_30px_-8px_rgba(79,70,229,0.7)]"
                    : "w-[27%] border border-slate-100 bg-white text-slate-900 shadow-md sm:w-[25%]"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-lg sm:h-8 sm:w-8 ${
                    n.core ? "bg-white/20 text-white" : `bg-indigo-50 ${n.tone ?? "text-indigo-600"}`
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4">{n.icon}</Icon>
                </span>
                <p className="mt-1.5 break-words text-[10px] font-semibold leading-tight sm:mt-2 sm:text-xs">
                  {t(`nodes.${n.id}.title`)}
                </p>
                <p className={`break-words text-[8px] leading-tight sm:text-[10px] ${n.core ? "text-indigo-100" : "text-slate-500"}`}>
                  {t(`nodes.${n.id}.subtitle`)}
                </p>
                {n.core && (
                  <p className="mt-1 flex items-center gap-1 text-[8px] text-indigo-100 sm:text-[10px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-300" /> {t("active")}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-3 py-2.5 text-[11px] sm:px-5 sm:py-3 sm:text-xs">
            <p className="flex min-w-0 items-center gap-2 text-slate-500">
              <span className="h-2 w-2 shrink-0 rounded-full bg-green-400" />
              <span>{t("connectedStatus")}</span>
            </p>
            <button
              type="button"
              className="flex shrink-0 items-center gap-1 font-medium text-indigo-600 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-500"
            >
              {t("deploy")} <Icon className="h-3.5 w-3.5">{I.arrow}</Icon>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}