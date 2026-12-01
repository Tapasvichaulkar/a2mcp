"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { Outfit } from "next/font/google";
import { useTranslations } from "next-intl";

const outfit = Outfit({ subsets: ["latin"], display: "swap" });

/* -------------------------------------------------------------------------- */
/*  Shared bits                                                               */
/* -------------------------------------------------------------------------- */

function Pill({ tone, children }: { tone: "indigo" | "teal"; children: ReactNode }) {
  const styles =
    tone === "indigo"
      ? "border-indigo-200 bg-indigo-50 text-indigo-600"
      : "border-teal-200 bg-teal-50 text-teal-600";
  return (
    <span
      className={`inline-block rounded-full border px-5 py-2 text-sm font-medium uppercase tracking-widest ${styles}`}
    >
      {children}
    </span>
  );
}

const cardShadow = "shadow-[0_2px_20px_rgba(15,23,42,0.05)]";

/* -------------------------------------------------------------------------- */
/*  1. Contact info bar                                                       */
/* -------------------------------------------------------------------------- */

const iconProps = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-5 w-5",
};

const INFO = [
  {
    key: "emailUs",
    value: "contact@valopt.ai",
    href: "mailto:contact@valopt.ai",
    tone: "indigo",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </svg>
    ),
  },
  {
    key: "linkedin",
    value: "linkedin.com/company/valopt/",
    href: "https://linkedin.com/company/valopt/",
    tone: "indigo",
    underline: true,
    icon: (
      <svg {...iconProps}>
        <path d="M6 10v8M6 6.5v.01M11 18v-8m0 3a3 3 0 0 1 6 0v5" />
      </svg>
    ),
  },
  {
    key: "headquarters",
    value: "Paris, France",
    tone: "green",
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    key: "phone",
    value: "+33 1 23 45 67 89",
    href: "tel:+33123456789",
    tone: "dark",
    icon: (
      <svg {...iconProps}>
        <path d="M5 4h3.5l1.8 4.5-2.2 1.4a11 11 0 0 0 5 5l1.4-2.2L19 14.5V18a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2Z" />
      </svg>
    ),
  },
] as const;

const iconTone = {
  indigo: "bg-indigo-50 text-indigo-600",
  green: "bg-emerald-50 text-emerald-500",
  dark: "bg-indigo-50 text-indigo-600",
};
const valueTone = {
  indigo: "text-indigo-600",
  green: "text-emerald-500",
  dark: "text-slate-900",
};

export function ContactInfoBar() {
  const t = useTranslations("ContactInfoBar");

  return (
    <section className={`${outfit.className} bg-white px-4 sm:px-6 lg:px-10`}>
      <ul className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {INFO.map((item) => {
          const underline = "underline" in item && item.underline;
          const value = (
            <span
              className={`break-words text-base ${valueTone[item.tone]} ${
                underline ? "underline underline-offset-2" : ""
              }`}
            >
              {item.value}
            </span>
          );
          return (
            <li
              key={item.key}
              className={`flex items-start gap-4 rounded-3xl border border-slate-100 bg-white p-5 sm:p-6 ${cardShadow}`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconTone[item.tone]}`}
              >
                {item.icon}
              </span>
              <div className="min-w-0">
                <p className="font-medium text-slate-900">{t(item.key)}</p>
                {"href" in item ? (
                  <a href={item.href} className="mt-1 block hover:opacity-80">
                    {value}
                  </a>
                ) : (
                  <p className="mt-1">{value}</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. Where to find us                                                       */
/* -------------------------------------------------------------------------- */

function FlagFR() {
  return (
    <span aria-hidden className="flex h-5 w-7 shrink-0 overflow-hidden rounded-[3px]">
      <span className="flex-1 bg-[#0B3D9E]" />
      <span className="flex-1 bg-white ring-1 ring-inset ring-slate-100" />
      <span className="flex-1 bg-[#E8283C]" />
    </span>
  );
}

function FlagIN() {
  return (
    <span aria-hidden className="flex h-5 w-7 shrink-0 flex-col overflow-hidden rounded-[3px]">
      <span className="flex-1 bg-[#FF9933]" />
      <span className="flex flex-1 items-center justify-center bg-white">
        <span className="h-1.5 w-1.5 rounded-full border border-[#000080]" />
      </span>
      <span className="flex-1 bg-[#138808]" />
    </span>
  );
}

// These are names of texts in the "GlobalPresence" section of the JSON files
const LOCATIONS = [
  {
    badge: "headquarters",
    // Put these files in /public/images
    image: "/images/paris.jpg",
    alt: "parisImageAlt",
    flag: <FlagFR />,
    title: "paris",
    text: "parisDescription",
  },
  {
    badge: "globalNetwork",
    image: "/images/global-network.jpg",
    alt: "globalImageAlt",
    flag: <FlagIN />,
    title: "worldwide",
    text: "worldwideDescription",
  },
] as const;

export function WhereToFindUs() {
  const t = useTranslations("GlobalPresence");

  return (
    <section className={`${outfit.className} bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-10`}>
      <div className="mx-auto max-w-5xl text-center">
        <Pill tone="indigo">{t("badge")}</Pill>
        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          {t("heading")}
        </h2>

        <div className="mt-10 grid gap-6 text-left sm:mt-14 md:grid-cols-2 md:gap-8">
          {LOCATIONS.map((loc) => (
            <article
              key={loc.title}
              className={`overflow-hidden rounded-3xl border border-slate-100 bg-white ${cardShadow}`}
            >
              <div className="relative aspect-[16/9] w-full bg-slate-900">
                <Image
                  src={loc.image}
                  alt={t(loc.alt)}
                  fill
                  sizes="(min-width: 768px) 480px, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-sm font-medium text-indigo-600">
                  {t(loc.badge)}
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="flex items-center gap-3 text-xl font-semibold text-slate-950">
                  {loc.flag}
                  {t(loc.title)}
                </h3>
                <p className="mt-4 leading-relaxed text-slate-500">{t(loc.text)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. FAQ accordion                                                          */
/* -------------------------------------------------------------------------- */

export function FaqSection() {
  const t = useTranslations("FAQ");
  const faqs = t.raw("items") as { question: string; answer: string }[];
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={`${outfit.className} bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-10`}>
      <div className="mx-auto max-w-3xl text-center">
        <Pill tone="teal">{t("badge")}</Pill>
        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          {t("heading")}
        </h2>

        <div className="mt-10 flex flex-col gap-4 text-left sm:mt-14">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`rounded-3xl border border-slate-100 bg-white ${cardShadow}`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-3xl px-5 py-5 text-left text-base font-medium text-slate-950 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/20 sm:px-8 sm:py-6"
                  >
                    {item.question}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <svg
                        aria-hidden
                        viewBox="0 0 24 24"
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 leading-relaxed text-slate-600 sm:px-8 sm:pb-7">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}