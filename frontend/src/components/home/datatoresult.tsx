"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";

const GRADIENT = "bg-[linear-gradient(90deg,#7c3aed,#06b6d4)] bg-clip-text text-transparent";
const CYCLE_MS = 5500;

// "id" finds the text in the "DataToResults.steps" section of the JSON files
type Step = {
  id: "connectData" | "trainAgent" | "deployChannels" | "monitorImprove";
  icon: ReactNode;
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5 sm:h-6 sm:w-6",
  "aria-hidden": true,
};

const STEPS: Step[] = [
  {
    id: "connectData",
    icon: (
      <svg {...iconProps}>
        <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
        <path d="M5 5.5v13c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-13" />
        <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
      </svg>
    ),
  },
  {
    id: "trainAgent",
    icon: (
      <svg {...iconProps}>
        <rect x="7" y="7" width="10" height="10" rx="1.5" />
        <rect x="10" y="10" width="4" height="4" rx="0.5" />
        <path d="M10 3v2M14 3v2M10 19v2M14 19v2M3 10h2M3 14h2M19 10h2M19 14h2" />
      </svg>
    ),
  },
  {
    id: "deployChannels",
    icon: (
      <svg {...iconProps}>
        <path d="M21 3 10 14" />
        <path d="m21 3-7 18-4-7-7-4 18-7z" />
      </svg>
    ),
  },
  {
    id: "monitorImprove",
    icon: (
      <svg {...iconProps}>
        <path d="m3 17 6-6 4 4 8-8" />
        <path d="M15 7h6v6" />
      </svg>
    ),
  },
];

export default function DataToResults() {
  const t = useTranslations("DataToResults");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance, but not when hovered/focused or if the user prefers reduced motion
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % STEPS.length), CYCLE_MS);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="relative isolate overflow-hidden bg-white px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24">
      {/* Background: grid + purple glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.07)_1px,transparent_1px)] bg-[size:40px_40px] sm:bg-[size:50px_50px]" />
        <div className="absolute inset-x-0 bottom-0 h-[75%] bg-[radial-gradient(ellipse_75%_80%_at_50%_100%,rgba(99,102,241,0.8),rgba(99,102,241,0.15)_60%,transparent_80%)]" />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-violet-700 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
            {t("label")}
          </span>

          <h2 className="mt-5 text-4xl font-medium leading-[1.1] tracking-tight text-slate-900 sm:mt-6 sm:text-5xl lg:text-6xl">
            {t("titleStart")} <span className={GRADIENT}>{t("titleHighlight1")}</span>
            <br />
            {t("titleMiddle")} <span className={GRADIENT}>{t("titleHighlight2")}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base text-slate-500 sm:mt-6 sm:text-lg">
            {t("description")}
          </p>
        </div>

        {/* Icon rail */}
        <div className="relative mx-auto mt-10 flex max-w-xs items-center justify-between sm:mt-14 sm:max-w-xl lg:max-w-3xl">
          <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 h-px bg-indigo-300/60" />
          {STEPS.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(i)}
                aria-label={t(`steps.${s.id}.title`)}
                className="rounded-full p-1.5 outline-none ring-1 ring-indigo-300/40 focus-visible:ring-2 focus-visible:ring-indigo-600 sm:p-2"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-white transition-all duration-300 sm:h-14 sm:w-14 ${
                    on
                      ? "scale-110 bg-indigo-600 shadow-[0_0_28px_rgba(79,70,229,0.55)]"
                      : "bg-indigo-500/80 hover:bg-indigo-500"
                  }`}
                >
                  {s.icon}
                </span>
              </button>
            );
          })}
        </div>

        {/* Steps card */}
        <div
          className="mt-14 rounded-3xl bg-slate-100/90 p-2 shadow-xl shadow-indigo-900/10 backdrop-blur sm:mt-20 sm:p-3 lg:mt-28"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200">
            {STEPS.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.id} className="lg:px-0">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={on ? "step" : undefined}
                    className={`h-full w-full rounded-2xl p-5 text-left outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-indigo-600 sm:p-6 lg:p-7 ${
                      on ? "bg-white shadow-md" : "hover:bg-white/50"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white transition-colors duration-300 sm:h-10 sm:w-10 ${
                        on ? "bg-indigo-600" : "bg-slate-600"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <h3
                      className={`mt-4 text-lg font-semibold transition-colors duration-300 sm:text-xl ${
                        on ? "text-indigo-600" : "text-slate-600"
                      }`}
                    >
                      {t(`steps.${s.id}.title`)}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed transition-colors duration-300 sm:text-base ${
                        on ? "text-slate-600" : "text-slate-500"
                      }`}
                    >
                      {t(`steps.${s.id}.text`)}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}