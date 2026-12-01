"use client";

import { useCallback, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { useLocale, useTranslations } from "next-intl";

const GRADIENT = "bg-[linear-gradient(90deg,#7c3aed,#06b6d4)] bg-clip-text text-transparent";

type Agent = {
  // "id" finds the text in the "AgentsCarousel.agents" section of the JSON files
  id: "support" | "voice" | "document" | "booking" | "knowledge";
  /** Preview image from the /public folder, e.g. "/r1.webp" */
  image?: string;
  featured?: boolean;
};

const AGENTS: Agent[] = [
  { id: "support", image: "/r2.webp" },
  { id: "voice", image: "/r3.webp" },
  { id: "document", image: "/r4.webp", featured: true },
  { id: "booking", image: "/r6.webp" },
  { id: "knowledge", image: "/r3.webp" },
];

export default function AgentsCarousel() {
  const t = useTranslations("AgentsCarousel");
  const locale = useLocale();
  const n = AGENTS.length;
  const [active, setActive] = useState(1); // Voice agent is in focus first, as in the design
  const touchX = useRef<number | null>(null);

  const go = useCallback((dir: number) => setActive((i) => (i + dir + n) % n), [n]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };

  const onTouchStart = (e: TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <section className="relative isolate overflow-hidden bg-white px-3 py-10 sm:px-6 sm:py-14 lg:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-violet-200/40 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-200/40 blur-3xl" />
      </div>

      {/* Heading */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-500 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-wide text-violet-700 sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-violet-600 ring-4 ring-violet-200" />
          {t("label")}
        </span>
        <h2 className="mt-4 text-2xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
          {t("title")}
          <br />
          <span className={GRADIENT}>{t("highlight")}</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-500 sm:text-base">
          {t("description")}
        </p>
      </div>

      {/* Carousel stage: all cards share one grid cell, so height follows the tallest card */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t("carouselLabel")}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="mx-auto mt-8 grid max-w-[1100px] place-items-center overflow-hidden rounded-3xl py-5 outline-none [perspective:1400px] focus-visible:ring-2 focus-visible:ring-indigo-500 sm:mt-10"
      >
        {AGENTS.map((a, i) => {
          let offset = (i - active + n) % n;
          if (offset > n / 2) offset -= n;
          const abs = Math.abs(offset);
          const hidden = abs > 1;
          const center = offset === 0;

          const transform = center
            ? "translateX(0) scale(1)"
            : `translateX(${offset * (hidden ? 110 : 84)}%) translateY(${hidden ? 0 : 6}%) rotate(${
                offset * 6
              }deg) rotateY(${-offset * 12}deg) scale(${hidden ? 0.7 : 0.88})`;

          const title = t(`agents.${a.id}.title`);
          const chips = t.raw(`agents.${a.id}.chips`) as string[];

          return (
            <article
              key={a.id}
              aria-hidden={!center}
              aria-label={`${i + 1} ${locale === "fr" ? "sur" : "of"} ${n}`}
              onClick={() => !center && !hidden && setActive(i)}
              style={{ transform, zIndex: 30 - abs * 10 }}
              className={`col-start-1 row-start-1 w-[74vw] max-w-[300px] rounded-[22px] border border-slate-200/80 bg-white p-3 shadow-[0_30px_80px_-30px_rgba(79,70,229,0.35)] transition-all duration-500 ease-out motion-reduce:transition-none sm:w-[360px] sm:max-w-none sm:p-4 md:w-[400px] lg:w-[460px] lg:p-5 ${
                center
                  ? "opacity-100"
                  : hidden
                  ? "pointer-events-none opacity-0"
                  : "cursor-pointer opacity-60 blur-[1.5px] hover:opacity-80"
              }`}
            >
              <Preview
                image={a.image}
                alt={locale === "fr" ? `Aperçu : ${title}` : `${title} preview`}
              />

              <span className="mt-3 inline-block rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-indigo-700">
                {a.featured ? t("featured") : t(`agents.${a.id}.tag`)}
              </span>

              <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">{t(`agents.${a.id}.text`)}</p>

              <ul className="mt-3 flex flex-wrap gap-1.5">
                {chips.map((c) => (
                  <li
                    key={c}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] text-slate-700 sm:text-xs"
                  >
                    {c}
                  </li>
                ))}
              </ul>

              <p className="mt-3 rounded-xl border border-indigo-100 bg-gradient-to-r from-slate-50 to-cyan-50/60 p-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <strong className="font-semibold text-slate-900">{t("outcomeLabel")}</strong>{" "}
                {t(`agents.${a.id}.outcome`)}
              </p>
            </article>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-2 flex flex-col items-center gap-2">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t("previousAgent")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-indigo-500 sm:h-11 sm:w-11"
          >
            <Arrow dir="left" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t("nextAgent")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-indigo-300 bg-white text-indigo-600 shadow-md transition hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-indigo-500 sm:h-11 sm:w-11"
          >
            <Arrow dir="right" />
          </button>
        </div>
        <p aria-live="polite" className="text-xs text-slate-400">
          {active + 1} / {n} {t("inFocus")}
        </p>
      </div>
    </section>
  );
}

function Preview({ image, alt }: { image?: string; alt: string }) {
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={image}
        alt={alt}
        className="aspect-[16/7] w-full rounded-xl border border-slate-100 bg-slate-50 object-cover object-top"
      />
    );
  }
  // Placeholder until you add real screenshots
  return (
    <div className="flex aspect-[12/6] w-full items-center justify-center rounded-xl border border-slate-100 bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="relative flex h-12 w-20 items-center justify-center gap-2.5 rounded-[22px] bg-slate-900 shadow-lg sm:h-14 sm:w-24">
        <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
      </div>
    </div>
  );
}

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {dir === "left" ? <path d="M19 12H5m6-6-6 6 6 6" /> : <path d="M5 12h14m-6-6 6 6-6 6" />}
    </svg>
  );
}