"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Urbanist } from "next/font/google";
import { useLocale, useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"], display: "swap" });

const DELAY = 4000; // time each agent stays on screen (ms)
const card = "rounded-2xl border border-slate-100 bg-white p-3 shadow-lg shadow-slate-200/70";

// Short texts that are not in the JSON files
const EXTRA = {
  en: {
    manAlt: "Man chatting on his phone",
    deliveryWindow: "Oct 24 - Oct 26",
    etaDate: "October 25, 09:15 AM",
  },
  fr: {
    manAlt: "Homme discutant sur son téléphone",
    deliveryWindow: "24 oct. - 26 oct.",
    etaDate: "25 octobre, 09:15",
  },
};

/* ---------- icons (drawn in code, no image files) ---------- */

const badges = {
  conversational: { color: "#10b981", path: "M5 6h10v7H9l-4 3z" },
  knowledge: { color: "#6366f1", path: "M10 7C8 5.5 6 5.5 4.5 6v8c1.5-.5 3.5-.5 5.5 1 2-1.5 4-1.5 5.5-1V6C14 5.5 12 5.5 10 7v8" },
  recommendation: { color: "#f97316", path: "M10 4.5l1.6 3.5 3.9.5-2.9 2.6.8 3.9-3.4-2-3.4 2 .8-3.9L4.5 8.5 8.4 8z" },
  resolution: { color: "#2563eb", path: "M10 4l5 2v4c0 3-2.5 5-5 6-2.5-1-5-3-5-6V6zM7.5 10l2 2 3.5-4" },
};

type Kind = keyof typeof badges;

function Robot({ kind, className = "" }: { kind: Kind; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={className}>
      <path d="M30 12V6" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
      <circle cx="30" cy="5" r="3.5" fill="#22d3ee" />
      <rect x="5" y="22" width="8" height="14" rx="4" fill="#1e40af" />
      <rect x="47" y="22" width="8" height="14" rx="4" fill="#1e40af" />
      <rect x="9" y="12" width="42" height="34" rx="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="15" y="19" width="30" height="20" rx="9" fill="#0f172a" />
      <g fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round">
        <path d="M23 26v3M37 26v3" />
        <path d="M26 33q4 3 8 0" strokeWidth="2" />
      </g>
      <path d="M17 60c0-8 5-12 13-12s13 4 13 12z" fill="#cbd5e1" />
      <circle cx="49" cy="48" r="13" fill={badges[kind].color} stroke="#fff" strokeWidth="2" />
      <path
        transform="translate(39 38)"
        d={badges[kind].path}
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Shirt({ color, long = false, className = "" }: { color: string; long?: boolean; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={className}>
      <path
        d={
          long
            ? "M23 8q9 8 18 0l11 5 9 35-10 3-4-19v24H18V32l-4 19-10-3 9-35z"
            : "M22 8q10 9 20 0l17 10-7 13-6-3v28H18V28l-6 3-7-13z"
        }
        fill={color}
        stroke="#94a3b8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ---------- shared pieces ---------- */

function Chat({ icon, senders }: { icon: Kind; senders: ("user" | "bot")[] }) {
  const t = useTranslations("AgentShowcase");
  const messages = t.raw(`agents.${icon}.messages`) as string[];

  return (
    <div className="flex min-h-[340px] flex-col overflow-hidden rounded-2xl bg-white shadow-xl shadow-slate-300/60">
      <div className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-400 px-3 py-2 font-semibold text-white">
        <Robot kind={icon} className="h-8 w-8 rounded-full bg-white p-0.5" />
        {t(`agents.${icon}.name`)}
      </div>
      <ul className="flex-1 space-y-2 p-3">
        {messages.map((text, i) => (
          <li
            key={i}
            className={`w-fit max-w-[85%] rounded-2xl px-3 py-2 ${
              senders[i] === "user" ? "ml-auto rounded-tr-sm bg-indigo-50 text-purple-800" : "rounded-tl-sm bg-slate-100 text-slate-700"
            }`}
          >
            {text}
          </li>
        ))}
      </ul>
      {/* visual only, not a real input */}
      <div aria-hidden="true" className="m-3 flex items-center justify-between rounded-full border border-slate-100 py-1.5 pl-4 pr-1.5 text-stone-400">
        {t("chatPlaceholder")}
        <span className="grid h-8 w-8 place-items-center rounded-full bg-orange-500 text-white">➤</span>
      </div>
    </div>
  );
}

/* three columns on desktop; on small screens the chat comes first */
function Layout({ left, chat, right }: { left: ReactNode; chat: ReactNode; right: ReactNode }) {
  return (
    <div className="mx-auto grid max-w-sm gap-4 lg:max-w-none lg:grid-cols-[1fr_280px_1fr] lg:items-start">
      <div className="order-2 space-y-3 lg:order-1">{left}</div>
      <div className="order-1 lg:order-2">{chat}</div>
      <div className="order-3 space-y-3">{right}</div>
    </div>
  );
}

function Progress({ value, color }: { value: number; color: string }) {
  return (
    <div className="mt-2 h-1.5 rounded-full bg-slate-100">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
    </div>
  );
}

/* ---------- one panel per robot ---------- */

function ConversationalPanel() {
  const t = useTranslations("AgentShowcase");
  const locale = useLocale();
  const extra = EXTRA[locale === "fr" ? "fr" : "en"];

  return (
  <Layout
    left={
      <>
        <p className="w-fit rounded-full bg-emerald-500 px-4 py-2 font-semibold text-white">🎙 {t("planningTrip")}</p>
        <div className={card}>
          <h3 className="text-base font-bold">{t("actions")}</h3>
          {(
            [
              ["planItinerary", "bg-emerald-500 justify-end"],
              ["bookFlight", "bg-orange-300 justify-end"],
              ["setReminder", "bg-red-300 justify-start"],
            ] as const
          ).map(([label, toggle]) => (
            <p key={label} className="mt-3 flex items-center justify-between">
              {t(label)}
              <span aria-hidden="true" className={`flex h-5 w-10 items-center rounded-full px-0.5 ${toggle}`}>
                <span className="h-4 w-4 rounded-full bg-white" />
              </span>
            </p>
          ))}
        </div>
      </>
    }
    chat={
      <Chat icon="conversational" senders={["user", "bot", "user"]} />
    }
    right={
      <>
        {/* the only image file: public/images/agents/man.webp */}
        <Image
          src="/man.png"
          alt={extra.manAlt}
          width={450}
          height={462}
          className="mx-auto w-full max-w-[260px]"
        />
        <div aria-hidden="true" className="relative -mt-6 flex h-16 items-center justify-center gap-[3px] rounded-xl bg-emerald-500">
          {[20, 35, 25, 55, 40, 70, 50, 90, 60, 100, 75, 55, 85, 45, 65, 35, 50, 25, 30, 15].map((h, i) => (
            <span key={i} className="w-1 rounded-full bg-white" style={{ height: `${h * 0.7}%` }} />
          ))}
        </div>
        <p className={`${card} mx-auto flex w-fit items-center gap-3 font-bold`}>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-green-500 text-white">✓</span>
          {t("taskCompleted")}
        </p>
      </>
    }
  />
  );
}

function KnowledgePanel() {
  const t = useTranslations("AgentShowcase");
  const knowledgeSources = t.raw("knowledgeSources") as string[];
  const sources = t.raw("sources") as string[];

  return (
  <Layout
    left={
      <div className={`${card} overflow-hidden !p-0`}>
        <div aria-hidden="true" className="flex gap-1.5 bg-slate-800 p-3">
          {["bg-red-500", "bg-amber-500", "bg-green-500"].map((c) => (
            <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />
          ))}
        </div>
        <div className="p-3">
          <h3 className="rounded-lg border-2 border-indigo-500 px-3 py-2 text-base font-semibold text-indigo-600">{t("knowledgeBase")}</h3>
          <ol className="mt-3 space-y-2">
            {knowledgeSources.map((source, i) => (
              <li key={source} className="flex gap-2 rounded-lg border border-slate-100 p-2.5">
                <b>{i + 1}.</b>
                {source}
              </li>
            ))}
          </ol>
        </div>
      </div>
    }
    chat={
      <Chat icon="knowledge" senders={["bot", "user", "bot"]} />
    }
    right={
      <>
        <p className="mx-auto w-fit rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-bold uppercase text-orange-600">
          ⟳ {t("syncing")}
        </p>
        <div className={card}>
          <h3 className="text-base font-bold">{t("addKnowledgeSource")}</h3>
          {/* Letter tiles: swap in each brand's official logo file if you like */}
          <ul className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
            {sources.map((s) => (
              <li key={s} className="rounded-lg border border-slate-100 px-1 py-1.5">
                <span aria-hidden="true" className="mx-auto mb-1 grid h-7 w-7 place-items-center rounded-md bg-slate-100 text-sm font-bold">
                  {s[0]}
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className={card}>
          <p className="font-bold">⚡ {t("knowledgeSynthesis")}</p>
          <p className="mt-1 text-xs font-bold text-orange-700">82% {t("complete")}</p>
          <Progress value={82} color="bg-orange-500" />
        </div>
      </>
    }
  />
  );
}

function RecommendationPanel() {
  const t = useTranslations("AgentShowcase");
  const products = t.raw("products") as { name: string; description: string }[];

  return (
  <Layout
    left={
      <>
        <div className={card}>
          <h3 className="text-base font-bold">{t("orderHistory")}</h3>
          <div className="my-3 flex items-center gap-3">
            <Shirt color="#fff" className="h-20 w-20" />
            <p>
              {t("whiteTShirt")}
              <b className="block text-blue-700">$20.00</b>
            </p>
          </div>
          <p className="rounded-full bg-gradient-to-r from-blue-700 to-indigo-400 py-2.5 text-center font-bold text-white">{t("reorder")}</p>
        </div>
        <div className={card}>
          <p className="uppercase tracking-wide text-slate-500">{t("averageOrderValue")}</p>
          <p className="mt-1 text-2xl font-bold">16% {t("increase")}</p>
          <Progress value={66} color="bg-blue-700" />
        </div>
      </>
    }
    chat={
      <Chat icon="recommendation" senders={["bot", "user", "bot"]} />
    }
    right={
      <div className={card}>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">{t("curatorPick")}</p>
        <h3 className="mt-2 font-bold">{t("recommendationTitle")}</h3>
        <ul className="mt-3 grid grid-cols-3 gap-2 text-xs">
          {(
            [
              ["#556b2f", "$48.00"],
              ["#ec4879", "$54.00"],
              ["#1f567d", "$50.00"],
            ] as const
          ).map(([color, price], i) => (
            <li key={color}>
              <Shirt color={color} long className="aspect-square w-full rounded-lg bg-slate-50 p-1" />
              <p className="mt-2 font-bold">{products[i]?.name}</p>
              <p className="mt-1 text-slate-500">{products[i]?.description}</p>
              <p className="mt-1 text-sm font-bold text-blue-700">{price}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-right text-xs font-bold uppercase text-blue-700">{t("viewRecommendations")}</p>
      </div>
    }
  />
  );
}

function ResolutionPanel() {
  const t = useTranslations("AgentShowcase");
  const locale = useLocale();
  const extra = EXTRA[locale === "fr" ? "fr" : "en"];
  const events = t.raw("trackingEvents") as { time: string; event: string }[];

  return (
  <Layout
    left={
      <>
        <div className={card}>
          <p className="flex items-center gap-3 text-base font-bold">
            <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-blue-100 text-sm text-blue-700">
              MO
            </span>
            Mark Ortega
          </p>
          <h3 className="mt-4 border-b border-slate-100 pb-3 text-base font-bold">{t("revisedDelivery")}</h3>
          <p className="mt-3 text-slate-400">{t("delayedOrder")}</p>
          <p className="mt-2 font-bold">{t("nextStep")}</p>
        </div>
        <div className={card}>
          <p className="text-slate-400">📅 {t("newDeliveryWindow")}</p>
          <p className="mt-1 text-lg font-bold">{extra.deliveryWindow}</p>
        </div>
      </>
    }
    chat={
      <Chat icon="resolution" senders={["user", "bot"]} />
    }
    right={
      <>
        <div className={card}>
          <p className="text-xs text-slate-500">{t("consignmentId")}</p>
          <p className="text-2xl font-bold text-fuchsia-600">#LX-8842-PT</p>
          <p className="mt-2 w-fit rounded-full bg-gradient-to-r from-violet-600 to-orange-500 px-3 py-1 text-xs font-bold text-white">
            {t("eta")}: {extra.etaDate}
          </p>
          <ol className="ml-1 mt-3 border-l-2 border-slate-800">
            {events.map(({ time, event }) => (
              <li key={event} className="relative pb-2 pl-4 last:pb-0 before:absolute before:-left-[6px] before:top-1 before:h-2.5 before:w-2.5 before:rounded-full before:bg-slate-800">
                <span className="block text-xs text-slate-400">{time}</span>
                <b>{event}</b>
              </li>
            ))}
          </ol>
        </div>
        <div className={card}>
          <p className="font-bold">⚙ {t("autonomousValidation")}</p>
          <p className="text-xs text-slate-500">{t("verifyingInventory")}</p>
          <p className="mt-2 border-t border-slate-100 pt-2 font-bold">🔔 {t("inboundEngagement")}</p>
          <p className="text-xs text-slate-500">{t("priorityInquiry")}</p>
        </div>
      </>
    }
  />
  );
}

/* Order of the robots = order of the screens */
const agents: { icon: Kind; Panel: () => ReactNode }[] = [
  { icon: "conversational", Panel: ConversationalPanel },
  { icon: "knowledge", Panel: KnowledgePanel },
  { icon: "recommendation", Panel: RecommendationPanel },
  { icon: "resolution", Panel: ResolutionPanel },
];

export default function Agents() {
  const t = useTranslations("AgentShowcase");
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [stopped, setStopped] = useState(false);

  // start only when the section is on screen, so visitors see robot 1 first
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStopped(true);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || hover || stopped) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % agents.length), DELAY);
    return () => clearTimeout(timer);
  }, [active, visible, hover, stopped]);

  return (
    <section
      ref={ref}
      className={`${urbanist.className} overflow-hidden bg-gradient-to-br from-blue-50 via-violet-50 to-pink-50 px-4 py-6 text-slate-800`}
    >
      <header className="text-center">
        <p className="inline-block rounded-full border border-blue-500 px-5 py-1.5 text-xs font-bold uppercase text-blue-600">
          {t("badge")}
        </p>
        <h2 className="mx-auto mt-2 max-w-3xl text-lg text-slate-500 sm:text-xl">
          {t("heading")}
        </h2>
        <p className="relative mx-auto mt-3 w-60 rounded-full border-2 border-white bg-gradient-to-r from-blue-400 to-blue-600 py-1.5 text-base text-white shadow-lg after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-x-8 after:border-t-[14px] after:border-x-transparent after:border-t-violet-700">
          {t(`agents.${agents[active].icon}.name`)}
        </p>
      </header>

      {/* five circles: the middle one is the active agent */}
      <div
        className="mt-4 flex items-center justify-center gap-2 sm:gap-10"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        {[-2, -1, 0, 1, 2].map((step) => {
          const index = (active + step + agents.length) % agents.length;
          const agent = agents[index];
          const center = step === 0;
          return (
            <button
              key={step}
              type="button"
              onClick={() => setActive(index)}
              aria-label={t("showAgent", {
                name: t(`agents.${agent.icon}.name`),
              })}
              aria-current={center || undefined}
              className={`grid shrink-0 place-items-center rounded-full bg-white shadow-md transition-transform hover:scale-105 ${
                center ? "h-20 w-20 ring-1 ring-indigo-100" : "h-12 w-12 sm:h-14 sm:w-14"
              } ${step === 1 ? "ring-2 ring-blue-600" : ""}`}
            >
              <Robot kind={agent.icon} className={center ? "h-[60px] w-[60px]" : "h-9 w-9 sm:h-10 sm:w-10"} />
            </button>
          );
        })}
      </div>

      <div className="relative mx-auto h-7 max-w-[1080px]">
        <div aria-hidden="true" className="mx-auto h-full w-0 border-l-2 border-dashed border-blue-600" />
        <button type="button" onClick={() => setStopped((v) => !v)} className="absolute right-2 top-0.5 px-2 text-xs text-slate-500 underline">
          {stopped ? t("play") : t("pause")}
        </button>
      </div>

      <div className="mx-auto flex max-w-[1080px] overflow-hidden rounded-3xl bg-white/90 shadow-xl shadow-indigo-100">
        <aside aria-hidden="true" className="hidden w-36 shrink-0 flex-col border-r border-slate-100 p-5 lg:flex">
          <p className="text-sm font-bold">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-green-400" />
            {t("liveAgent")}
          </p>
          {["w-4/5", "w-3/5", "w-full"].map((w) => (
            <span key={w} className={`mt-5 h-1.5 rounded-full bg-indigo-50 ${w}`} />
          ))}
          <span className="mt-auto grid h-10 w-10 place-items-center rounded-full bg-blue-600 text-xl text-white">+</span>
        </aside>

        {/* all panels share one grid cell, so the height never jumps */}
        <div className="grid min-w-0 flex-1 p-3 text-[13px]">
          {agents.map((agent, i) => (
            <div
              key={agent.icon}
              className={`min-w-0 [grid-area:1/1] transition-all duration-500 motion-reduce:transition-none ${
                i === active ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
              }`}
            >
              <agent.Panel />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}