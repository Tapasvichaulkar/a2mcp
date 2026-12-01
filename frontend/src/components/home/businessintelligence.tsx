"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Urbanist } from "next/font/google";
import {
  Database,
  FileText,
  Headphones,
  Lightbulb,
  Mail,
  Pencil,
  SendHorizontal,
  Sparkles,
  Ticket,
  UserRound,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"] });

/** true = visitors can click and type (sample replies). false = looks the same, does nothing. */
const INTERACTIVE = true;

/* ------------------------------ Content ----------------------------- */

// These names find the text in the "BusinessIntelligence" section of the JSON files
const stats = ["autoResolution", "efficiency"] as const;

/**
 * To show a real logo, put the official file in /public/integrations
 * and add e.g. logo: "/integrations/crm.svg" to that item.
 */
const integrations: { name: string; icon: LucideIcon; color: string; logo?: string }[] = [
  { name: "CRM", icon: Database, color: "text-sky-500" },
  { name: "Contacts", icon: Users, color: "text-orange-400" },
  { name: "Helpdesk", icon: Headphones, color: "text-teal-700" },
  { name: "Documents", icon: FileText, color: "text-slate-800" },
];

/* --------------------------- Demo replies --------------------------- */

const actions = [
  { id: "summarize", icon: Lightbulb, reply: "summarize" },
  { id: "suggest", icon: Pencil, reply: "suggest" },
  { id: "generateEmail", icon: Mail, reply: "email" },
] as const;

/**
 * Sample answers based on English and French keywords. To connect a real AI
 * later, replace this with a request to your own API route (keep API keys on
 * the server).
 */
function getDemoReply(question: string) {
  const q = question.toLowerCase();
  if (/seat|si[eè]ge|place/.test(q)) return "seat";
  if (/e-?mail|courriel/.test(q)) return "emailSent";
  if (/status|statut|booking|r[eé]servation|confirm/.test(q)) return "confirmed";
  if (/customer|client|name|\bnom\b/.test(q)) return "customerName";
  return "fallback";
}

type ReplyKey =
  | (typeof actions)[number]["reply"]
  | ReturnType<typeof getDemoReply>;

// Keys are saved (not text), so an open reply also changes language
type Reply = {
  action?: (typeof actions)[number]["id"];
  question?: string;
  answer: ReplyKey;
};

/* ------------------------------ Pieces ------------------------------ */

function ResponseOptions() {
  const t = useTranslations("BusinessIntelligence.response");
  const [reply, setReply] = useState<Reply | null>(null);
  const [typing, setTyping] = useState(false);
  const [question, setQuestion] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const respond = (next: Reply) => {
    clearTimeout(timer.current);
    setReply(next);
    setTyping(true);
    timer.current = setTimeout(() => setTyping(false), 600);
  };

  const close = () => {
    clearTimeout(timer.current);
    setReply(null);
    setTyping(false);
  };

  const ask = (event: FormEvent) => {
    event.preventDefault();
    const text = question.trim();
    if (!INTERACTIVE || !text) return;
    respond({ question: text, answer: getDemoReply(text) });
    setQuestion("");
  };

  return (
    <div className="rounded-3xl border border-slate-300 bg-white p-4 shadow-[0_20px_45px_-18px_rgba(30,41,90,0.2)]">
      <h3 className="text-[0.9375rem] font-bold text-slate-900">{t("title")}</h3>

      <fieldset disabled={!INTERACTIVE} className="min-w-0">
        <div className="mt-3 space-y-2">
          {actions.map(({ id, icon: Icon, reply: answer }) => (
            <button
              key={id}
              type="button"
              onClick={() => respond({ action: id, answer })}
              className="flex min-h-10 w-full items-center gap-2 rounded-full border border-slate-400/80 px-3 py-1.5 text-left text-sm font-medium text-slate-800 transition enabled:cursor-pointer enabled:hover:border-indigo-400 enabled:hover:bg-indigo-50"
            >
              <Icon aria-hidden className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} />
              {t(id)}
            </button>
          ))}
        </div>

        <div className="mt-3 border-t border-slate-100 pt-3">
          <div aria-live="polite">
            {reply && (
              <div className="mb-3 rounded-2xl bg-indigo-50 p-3.5 text-sm text-slate-700">
                <div className="flex items-start justify-between gap-2">
                  <p className="min-w-0 break-words font-bold text-slate-900">
                    {reply.action ? t(reply.action) : reply.question}
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    aria-label={t("close")}
                    className="cursor-pointer text-slate-400 hover:text-slate-700"
                  >
                    <X aria-hidden className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1.5 whitespace-pre-line leading-relaxed">
                  {typing ? t("typing") : t(`replies.${reply.answer}`)}
                </p>
                <p className="mt-2 text-[0.6875rem] font-semibold uppercase tracking-wider text-indigo-400">
                  {t("demoReply")}
                </p>
              </div>
            )}
          </div>

          <form
            onSubmit={ask}
            className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-3 pr-1 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
          >
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              maxLength={120}
              aria-label={t("askLabel")}
              placeholder={t("placeholder")}
              className="min-w-0 flex-1 bg-transparent text-base text-slate-800 outline-none placeholder:text-slate-400 md:text-sm"
            />
            <button
              type="submit"
              aria-label={t("send")}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-white transition enabled:cursor-pointer enabled:hover:bg-indigo-600"
            >
              <SendHorizontal aria-hidden className="h-4 w-4" />
            </button>
          </form>
        </div>
      </fieldset>
    </div>
  );
}

function TicketCard() {
  const t = useTranslations("BusinessIntelligence.workflow");
  const locale = useLocale();

  const details = [
    { label: t("creationDate"), value: t("timeAgo") },
    { label: t("assignedAgent"), value: locale === "fr" ? "IA (Auto)" : "AI (Auto)" },
    { label: t("customer"), value: t("customerName") },
  ];

  return (
    <div className="rounded-3xl border border-slate-300 bg-white p-5 shadow-[0_20px_45px_-18px_rgba(30,41,90,0.2)]">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
          <Ticket aria-hidden className="h-5 w-5" />
        </span>
        <h3 className="text-base font-bold leading-snug text-slate-800">
          {t("ticketTitle")}
        </h3>
      </div>

      <dl className="mt-4 grid grid-cols-[auto_auto] justify-start gap-x-7 gap-y-3">
        <div>
          <dt className="text-xs text-slate-400">{t("status")}</dt>
          <dd className="mt-1">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-[0.6875rem] font-bold tracking-wider text-emerald-700">
              {t("confirmed")}
            </span>
          </dd>
        </div>
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-xs text-slate-400">{label}</dt>
            <dd className="mt-1 text-sm font-bold text-slate-900">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <h4 className="text-sm tracking-[0.15em] text-slate-400">{t("summary")}</h4>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {t("ticketSummary")}
        </p>
      </div>
    </div>
  );
}

const dashed = {
  fill: "none",
  stroke: "#5b5fe0",
  strokeWidth: 1.25,
  strokeDasharray: "4 4",
  vectorEffect: "non-scaling-stroke",
} as const;

/** Straight dashed connector used on phones */
function MobileLine() {
  return <div aria-hidden className="mx-auto h-7 w-0 border-l border-dashed border-indigo-500 md:hidden" />;
}

function Workflow() {
  const t = useTranslations("BusinessIntelligence.workflow");

  return (
    <div className="mx-auto w-full max-w-md md:max-w-[660px]">
      {/* Customer message + AI agent, centred over the gap between the cards */}
      <div className="flex flex-col items-center md:pl-[20%]">
        <div className="relative z-10 flex items-center gap-3 rounded-full border border-slate-300 bg-white py-2 pl-5 pr-2 shadow-[0_18px_35px_-18px_rgba(30,41,90,0.25)] md:pr-5">
          <p className="text-sm font-medium text-slate-700 md:text-[0.9375rem]">
            {t("customerMessage")}
          </p>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-400">
            <UserRound aria-hidden className="h-5 w-5" strokeWidth={1.5} />
          </span>
        </div>

        <svg aria-hidden viewBox="0 0 200 62" preserveAspectRatio="none" className="hidden h-9 w-40 md:block">
          <path d="M14 0C17 24 22 42 26 62" {...dashed} />
          <path d="M153 0C147 22 141 42 138 62" {...dashed} />
        </svg>
        <MobileLine />

        <div className="relative z-10 flex h-11 items-center gap-2.5 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 px-6 text-base font-semibold text-white shadow-[0_12px_35px_-6px_rgba(168,85,247,0.5)]">
          <Zap aria-hidden className="h-5 w-5 fill-current" />
          {t("aiAgent")}
        </div>
      </div>
      <MobileLine />

      <div className="relative md:pt-8">
        <svg
          aria-hidden
          viewBox="0 0 866 62"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-0 hidden h-[62px] w-full md:block"
        >
          <path d="M451 0C450 27 437 43 414 60" {...dashed} />
          <path d="M557 0C560 27 572 44 595 60" {...dashed} />
        </svg>

        <div className="relative grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,416fr)_minmax(0,177fr)_minmax(0,273fr)] md:gap-0">
          <TicketCard />

          <ul
            aria-label={t("connectedTools")}
            className="flex justify-center gap-3 md:flex-col md:items-end md:pr-2.5 md:pt-8"
          >
            {integrations.map(({ name, icon: Icon, color, logo }) => (
              <li
                key={name}
                title={name}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white shadow-md shadow-slate-900/5"
              >
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={logo} alt={name} className="h-6 w-6 object-contain" />
                ) : (
                  <>
                    <Icon aria-hidden className={`h-5 w-5 ${color}`} />
                    <span className="sr-only">{name}</span>
                  </>
                )}
              </li>
            ))}
          </ul>

          <div className="md:mt-1">
            <ResponseOptions />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-900 md:pl-[10%]">
        <p className="flex items-center gap-4">
          <Ticket aria-hidden className="h-5 w-5 shrink-0" />
          {t("ticketSubmitted")}
        </p>
        <p className="flex items-center gap-4">
          <Sparkles aria-hidden className="h-5 w-5 shrink-0" />
          {t("agentActions")}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------ Section ----------------------------- */

const gradientText =
  "bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent";

export default function BusinessIntelligence() {
  const t = useTranslations("BusinessIntelligence");
  const locale = useLocale();

  return (
    <section
      className={`${urbanist.className} overflow-hidden bg-gradient-to-b from-white to-[#f1f5ff] py-10 sm:py-12 lg:py-8`}
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:px-12 xl:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        {/* Text + stats */}
        <div className="flex min-w-0 flex-col items-center text-center xl:items-start xl:self-start xl:pt-6 xl:text-left">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-violet-500/70 py-1.5 pl-3.5 pr-4 text-xs font-semibold tracking-[0.08em] text-violet-600">
            <span
              aria-hidden
              className="h-2 w-2 shrink-0 rounded-full bg-violet-600 ring-4 ring-violet-200/70"
            />
            {t("label")}
          </p>

          {/* French words are longer, so its heading is wider and a little smaller */}
          <h2
            className={`mt-5 font-bold leading-[1.05] text-[#0f172a] xl:leading-[1.05] ${
              locale === "fr"
                ? "max-w-[11em] text-[clamp(1.75rem,6.5vw,2.375rem)]"
                : "max-w-[8.2em] text-[clamp(2rem,7.5vw,2.875rem)]"
            }`}
          >
            {t("titleStart")} <span className={gradientText}>{t("highlight1")}</span>{" "}
            {t("middle")} <span className={gradientText}>{t("highlight2")}</span>
          </h2>

          <p className="mt-5 max-w-sm text-base leading-7 text-slate-500">
            {t("description")}
          </p>

          <dl className="mt-6 grid w-full max-w-[380px] grid-cols-1 gap-3 text-left min-[420px]:grid-cols-2">
            {stats.map((id) => (
              <div
                key={id}
                className="flex flex-col rounded-2xl bg-white p-4 shadow-sm shadow-slate-900/5"
              >
                <dt className="order-2 mt-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-slate-900">
                  {t(`stats.${id}.label`)}
                </dt>
                <dd className="order-1 text-[1.75rem] font-bold leading-tight text-[#3b33e8]">
                  {t(`stats.${id}.value`)}
                </dd>
                <dd className="order-3 mt-1.5 text-[0.8125rem] font-medium leading-5 text-slate-800">
                  {t(`stats.${id}.description`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <Workflow />
      </div>
    </section>
  );
}