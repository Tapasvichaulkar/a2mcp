import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { Urbanist } from "next/font/google";
import { useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"], display: "swap" });

/*
  One 10s loop. The point reaches purple at 0.8s, blue at 3.2s, green at 5.6s,
  orange at 8s. Cards and nodes share one animation, delayed by 2.4s per step.
  If you change the 10s, change the 2.4s delay too (24% of the loop).
*/
const STEP = 2.4;

const css = `
.va-card { animation: va-lift 10s ease-in-out infinite; }
.va-glow { animation: va-glow 10s ease-in-out infinite; }
.va-node { animation: va-pop 10s ease-in-out infinite; }
.va-x { animation: va-x 10s linear infinite; }
.va-y { animation: va-y 10s cubic-bezier(.333,0,.667,1) infinite; }
.va-dot { animation: va-color 10s linear infinite; }

@keyframes va-lift { 0%,5% { transform: translateY(0) } 10%,20% { transform: translateY(-12px) } 26%,100% { transform: translateY(0) } }
@keyframes va-glow { 0%,5% { opacity: 0 } 10%,20% { opacity: 1 } 26%,100% { opacity: 0 } }
@keyframes va-pop { 0%,5% { transform: scale(1) } 10%,20% { transform: scale(1.25) } 26%,100% { transform: scale(1) } }
@keyframes va-x {
  0% { transform: translateX(0) } 8%,20% { transform: translateX(12.5%) } 32%,44% { transform: translateX(37.5%) }
  56%,68% { transform: translateX(62.5%) } 80%,92% { transform: translateX(87.5%) } 100% { transform: translateX(100%) }
}
@keyframes va-y {
  0%,20% { transform: translateY(65px) } 32%,44% { transform: translateY(28px) }
  56%,68% { transform: translateY(108px) } 80%,100% { transform: translateY(28px) }
}
@keyframes va-color {
  0% { background: #a855f7; opacity: 0 } 3% { opacity: 1 } 20% { background: #a855f7 } 32%,44% { background: #3b82f6 }
  56%,68% { background: #22c55e } 80% { background: #f97316 } 97% { opacity: 1 } 100% { background: #f97316; opacity: 0 }
}

@media (prefers-reduced-motion: reduce) { .va-flow * { animation: none !important } .va-x { display: none } }
`;

const icons = {
  chat: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  brain:
    "M12 5a3 3 0 0 0-6 .5A3.5 3.5 0 0 0 4 11a3.5 3.5 0 0 0 2 6 3 3 0 0 0 6 1zm0 0a3 3 0 0 1 6 .5 3.5 3.5 0 0 1 2 5.5 3.5 3.5 0 0 1-2 6 3 3 0 0 1-6 1",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.3-4.3",
  pulse: "M22 12h-4l-3 9L9 3l-3 9H2",
};

type IconName = keyof typeof icons;

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d={icons[name]} />
    </svg>
  );
}

const box = "rounded-lg border border-slate-200 bg-slate-50 p-3";
const chip = "rounded-md bg-white px-2 py-1 text-xs shadow-sm";

/* ---------- content of each card ---------- */

function CustomerQueryBody() {
  const t = useTranslations("Workflow.steps.customerQuery");

  return (
    <>
      <blockquote className={`${box} italic leading-relaxed text-stone-600`}>
        “{t("message")}”
      </blockquote>
      <p className="mt-3 flex gap-2 text-[11px] font-bold uppercase text-blue-700">
        <span className="rounded bg-blue-50 px-2 py-1">{t("voiceInput")}</span>
        <span className="rounded bg-blue-50 px-2 py-1">{t("verified")}</span>
      </p>
    </>
  );
}

function IntentBody() {
  const t = useTranslations("Workflow.steps.intent");
  const tokens = t.raw("tokens") as string[];

  return (
    <>
      <p className={`${box} font-semibold`}>
        {t("intentLabel")} <span className="font-normal text-blue-700">{t("productSearch")}</span>
      </p>
      <div className={`${box} mt-3`}>
        <p className="text-xs font-semibold uppercase">{t("contextTokens")}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {tokens.map((token) => (
            <li key={token} className={chip}>
              {token}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function SelectionBody() {
  const t = useTranslations("Workflow.steps.selection");

  return (
    <div className="text-center">
      <div className="relative mx-auto grid h-14 w-14 place-items-center text-green-400">
        <span className="absolute inset-0 animate-[spin_8s_linear_infinite] rounded-full border-2 border-dashed border-green-300" />
        <Icon name="search" />
      </div>
      <p className="mx-auto mt-3 max-w-[11rem] text-xs font-semibold uppercase text-slate-500">
        {t("description")}
      </p>
    </div>
  );
}

function ResponseBody() {
  const t = useTranslations("Workflow.steps.response");

  return (
    <>
      {/* Free Unsplash photo by Anthony Roberts. next.config needs no change because of "unoptimized". */}
      <div className="relative aspect-[2/1] overflow-hidden rounded-lg bg-slate-200">
        <Image
          src="https://images.unsplash.com/photo-1660855551570-dd44e0ab800c?auto=format&fit=crop&w=600&h=300&q=70"
          alt={t("imageAlt")}
          fill
          unoptimized
          className="object-cover"
        />
      </div>
      <p className="mt-3 text-xs font-semibold uppercase">{t("recommendation")}</p>
      <p className="mt-1 text-stone-600">{t("product")}</p>
    </>
  );
}

// "id" finds the title in the "Workflow.steps" section of the JSON files
const steps: {
  id: "customerQuery" | "intent" | "selection" | "response";
  icon: IconName;
  color: string;
  offset: string;
  y: number;
  Body: () => ReactNode;
}[] = [
  { id: "customerQuery", icon: "chat", color: "#a855f7", offset: "lg:mt-14", y: 65, Body: CustomerQueryBody },
  { id: "intent", icon: "brain", color: "#3b82f6", offset: "lg:mt-4", y: 28, Body: IntentBody },
  { id: "selection", icon: "search", color: "#22c55e", offset: "lg:mt-24", y: 108, Body: SelectionBody },
  { id: "response", icon: "pulse", color: "#f97316", offset: "lg:mt-0", y: 28, Body: ResponseBody },
];

export default function Workflow() {
  const t = useTranslations("Workflow");

  return (
    <section className={`${urbanist.className} va-flow overflow-hidden bg-blue-50 px-5 py-10 text-neutral-900`}>
      <style>{css}</style>

      <header className="text-center">
        <p className="inline-block rounded-full border border-blue-500 px-5 py-1.5 text-xs uppercase text-blue-600">
          {t("badge")}
        </p>
        <h2 className="mt-3">
          <span className="bg-gradient-to-r from-fuchsia-600 via-purple-700 to-indigo-950 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl lg:text-5xl">
            {t("heading")}
          </span>
        </h2>
        <p className="mt-2 text-base text-slate-500 lg:text-lg">
          {t("description")}
        </p>
      </header>

      <div className="mx-auto mt-8 max-w-[1300px]">
        {/* No grid gap on purpose: column centres must stay at 12.5%, 37.5%, 62.5%, 87.5% */}
        <ol className="grid items-start gap-y-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.id} className={`px-2 ${step.offset}`}>
              <article
                className="va-card relative mx-auto max-w-sm rounded-xl border-l-4 bg-white p-4 text-sm shadow-md shadow-slate-200"
                style={{ borderColor: step.color, animationDelay: `${i * STEP}s` }}
              >
                {/* highlight shown only while the card is lifted */}
                <span
                  aria-hidden="true"
                  className="va-glow pointer-events-none absolute inset-0 rounded-xl border border-[var(--c)] opacity-0 shadow-xl shadow-[var(--c)]/30"
                  style={{ "--c": step.color, animationDelay: `${i * STEP}s` } as CSSProperties}
                />
                <div className="mb-3 flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white"
                    style={{ background: step.color }}
                  >
                    <Icon name={step.icon} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold leading-snug">
                      {t(`steps.${step.id}.title`)}
                    </h3>
                    {step.id === "response" && (
                      <p className="text-xs font-semibold text-slate-400">{t("steps.response.note")}</p>
                    )}
                  </div>
                </div>
                <step.Body />
              </article>
            </li>
          ))}
        </ol>

        {/* Connector line, desktop only */}
        <div aria-hidden="true" className="relative mt-4 hidden h-[140px] lg:block">
          <svg viewBox="0 0 1000 140" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="va-line" gradientUnits="userSpaceOnUse" x1="0" x2="1000" y1="0" y2="0">
                {steps.map((s, i) => (
                  <stop key={s.id} offset={0.125 + i * 0.25} stopColor={s.color} />
                ))}
              </linearGradient>
            </defs>
            <path
              d="M0 65H125C208.33 65 291.67 28 375 28C458.33 28 541.67 108 625 108C708.33 108 791.67 28 875 28H1000"
              fill="none"
              stroke="url(#va-line)"
              strokeWidth="4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Travelling point: one layer moves across, the other moves up and down */}
          <div className="va-x absolute inset-0">
            <div className="va-y absolute inset-0">
              <span className="va-dot absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border-4 border-white opacity-0 shadow-lg" />
            </div>
          </div>

          {steps.map((step, i) => (
            <div
              key={step.id}
              className="absolute -ml-6 -mt-6 h-12 w-12"
              style={{ left: `${12.5 + i * 25}%`, top: step.y }}
            >
              <div className="va-node relative h-full w-full" style={{ animationDelay: `${i * STEP}s` }}>
                <span className="absolute -inset-6 rounded-full opacity-10" style={{ background: step.color }} />
                <span className="absolute -inset-3 rounded-full opacity-10" style={{ background: step.color }} />
                <span
                  className="relative grid h-full w-full place-items-center rounded-full border-4 border-white/40 bg-clip-padding text-white"
                  style={{ backgroundColor: step.color }}
                >
                  <Icon name={step.icon} className="h-5 w-5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}