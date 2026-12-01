import Link from "next/link";
import { Urbanist } from "next/font/google";
import { useTranslations } from "next-intl";
import BookDemoButton from "./bookdemo";

const urbanist = Urbanist({ subsets: ["latin"] });

const perks = ["noCard", "trial", "cancel"] as const;

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-indigo-400"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8.5 12.5l2.5 2.5 4.5-5" />
    </svg>
  );
}

export default function CtaSection() {
  const t = useTranslations("CtaSection");

  const button =
    "group inline-flex min-h-11 py-1.5 items-center justify-between gap-3 rounded-full border pl-5 pr-1.5 text-sm font-bold transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 motion-reduce:transition-none sm:min-h-12 sm:text-base";

  return (
    <section
      className={`${urbanist.className} w-full overflow-hidden bg-white py-10 sm:py-12 lg:py-16`}
    >
      <div className="relative isolate mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Panel */}
        <div className="rounded-2xl border border-white bg-gradient-to-br from-indigo-50 to-slate-50 px-4 py-9 text-center shadow-[0_16px_40px_rgba(30,41,59,0.10)] sm:rounded-3xl sm:px-8 sm:py-12 lg:px-12 lg:py-14">

          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400 bg-white/40 px-3 py-1 text-xs font-semibold tracking-wider text-violet-600 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-violet-600" />
            {t("label")}
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-2xl font-bold leading-tight text-slate-900 sm:mt-6 sm:text-3xl md:text-4xl lg:text-5xl">
            {t("title")}{" "}
            <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent">
              {t("highlight")}
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-base lg:text-lg">
            {t("description")}
          </p>

         {/* Buttons */}
<div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
  <BookDemoButton
    className={`${button} w-full max-w-xs border-indigo-600 bg-indigo-600 text-white shadow-[0_8px_24px_rgba(79,70,229,0.25)] hover:bg-indigo-700 sm:w-auto`}
  >
    <>
      {t("bookDemo")}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-indigo-600">
        <ArrowIcon />
      </span>
    </>
  </BookDemoButton>

  <Link
    href="/contact-sales"
    className={`${button} w-full max-w-xs border-indigo-200 text-indigo-600 hover:bg-white sm:w-auto sm:max-w-none`}
  >
    <>
      {t("talkSales")}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100">
        <ArrowIcon />
      </span>
    </>
  </Link>
</div>
          {/* Perks */}
          <ul className="mt-7 flex flex-col items-center justify-center gap-3 text-xs text-slate-500 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3 sm:text-sm">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <CheckIcon />
                {t(`perks.${perk}`)}
              </li>
            ))}
          </ul>
        </div>

        {/* Background Glows */}
        <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-indigo-300/20 blur-3xl sm:h-72 sm:w-72" />
        <div className="pointer-events-none absolute -bottom-16 -left-10 -z-10 h-52 w-52 rounded-full bg-indigo-300/20 blur-3xl sm:h-64 sm:w-64" />

      </div>
    </section>
  );
}