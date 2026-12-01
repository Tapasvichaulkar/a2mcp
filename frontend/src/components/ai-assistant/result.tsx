import { Urbanist } from "next/font/google";
import { useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"], display: "swap" });

// "key" finds the value and label in the "Results" section of the JSON files
const stats = [
  {
    key: "roi",
    icon: "M11 4l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM19 3v4M17 5h4M5 19h.01",
  },
  { key: "resolution", icon: "M13 2L4 14h7l-1 8 10-12h-7z" },
  { key: "response", icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" },
  { key: "workload", icon: "M22 12h-4l-3 9L9 3l-3 9H2" },
] as const;

/* cards rise in as you scroll, in browsers that support it. others show them normally */
const css = `
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .rs-card { animation: rs-up linear both; animation-timeline: view(); }
  }
}
@keyframes rs-up { from { opacity: 0; transform: translateY(40px) } }
`;

/* soft colour background made with gradients, so there is no image to download */
const background = [
  "radial-gradient(40% 45% at 100% 5%, rgb(251 113 160 / .45), transparent)",
  "radial-gradient(35% 40% at 100% 50%, rgb(192 132 252 / .35), transparent)",
  "radial-gradient(45% 60% at 0% 75%, rgb(96 165 250 / .5), transparent)",
  "linear-gradient(to bottom, #f8faff, #e8f0ff)",
].join(",");

export default function Results() {
  const t = useTranslations("Results");

  return (
    /* overflow-clip (not overflow-hidden) keeps the scroll animation working */
    <section
      className={`${urbanist.className} relative overflow-clip px-4 py-14 text-neutral-800`}
      style={{ background }}
    >
      <style>{css}</style>

      {/* light glass panels */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -left-10 bottom-0 h-3/5 w-40 -skew-y-12 rounded-3xl border border-white/70 bg-white/20" />
        <span className="absolute bottom-0 left-1/4 h-2/5 w-32 -skew-y-6 rounded-3xl bg-blue-200/20" />
        <span className="absolute -right-8 bottom-6 h-1/2 w-44 skew-y-12 rounded-3xl border border-white/70 bg-white/20" />
      </div>

      <div className="relative mx-auto max-w-[1100px]">
        <header className="text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl lg:leading-tight">
            {t("headingStart")}{" "}
            <span className="block">
              <span className="bg-gradient-to-r from-fuchsia-600 via-purple-700 to-indigo-950 bg-clip-text text-transparent">
                {t("headingHighlight")}
              </span>
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base text-slate-600 lg:text-lg">
            {t("description")}
          </p>
        </header>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <li
              key={stat.key}
              className="rs-card"
              // each card starts a little after the one before it
              style={{ animationRange: `entry ${i * 10}% entry ${60 + i * 10}%` }}
            >
              <div className="h-full rounded-3xl bg-white/95 p-5 shadow-lg shadow-blue-200/40 transition-transform duration-300 ease-out hover:-translate-y-2 motion-reduce:transition-none sm:p-7">
                <p className="w-fit bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-4xl font-bold text-transparent lg:text-5xl">
                  {t(`stats.${stat.key}.value`)}
                </p>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-6 h-6 w-6 text-violet-500"
                >
                  <path d={stat.icon} />
                </svg>
                <p className="mt-4 text-sm tracking-wide text-slate-600 sm:max-w-[11rem] sm:text-base">{t(`stats.${stat.key}.label`)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}