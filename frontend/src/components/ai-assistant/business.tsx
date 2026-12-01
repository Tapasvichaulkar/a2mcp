import { Urbanist } from "next/font/google";
import { useLocale, useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"], display: "swap" });

const icons = {
  data: "M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  box: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5",
  briefcase: "M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM8 20V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v15",
  shield: "M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10z",
  branch: "M6 3v12M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9",
  mic: "M16 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 8L3 18l3 3 10-9M12 8l4 4",
  check: "M22 11v1a10 10 0 1 1-6-9.2M9 11l3 3L22 4",
  chat: "M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z",
  bulb: "M9 18h6M10 22h4M15 14c.2-1 .7-1.7 1.5-2.5a6 6 0 1 0-9 0c.8.8 1.3 1.5 1.5 2.5z",
  target: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  verified: "M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10zM9 12l2 2 4-4",
  chart: "M5 20v-6M12 20V4M19 20V10",
};

// Icons and colours stay here. The words come from the JSON files, in the same order.
type Style = [icon: keyof typeof icons, colors: string];
type Item = [title: [string, string], icon: keyof typeof icons, colors: string];

const blue = "bg-blue-50 text-blue-500";
const indigo = "bg-indigo-50 text-indigo-500";

const inputStyles: Style[] = [
  ["data", blue],
  ["box", blue],
  ["briefcase", blue],
  ["shield", indigo],
  ["branch", "bg-teal-50 text-teal-500"],
  ["mic", "bg-fuchsia-50 text-fuchsia-500"],
];

const resultStyles: Style[] = [
  ["check", indigo],
  ["chat", blue],
  ["bulb", "bg-emerald-50 text-emerald-500"],
  ["target", "bg-violet-50 text-violet-500"],
  ["verified", "bg-green-50 text-green-500"],
  ["chart", blue],
];

function Icon({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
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
      <path d={d} />
    </svg>
  );
}

function Cards({ items, className }: { items: Item[]; className: string }) {
  return (
    <ul className={`mx-auto grid w-full max-w-md grid-cols-3 gap-2 sm:gap-3 lg:max-w-none ${className}`}>
      {items.map(([[first, second], icon, colors]) => (
        <li
          key={second + first}
          className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-b from-white to-slate-50 px-1 py-4 text-center shadow-sm transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none lg:min-h-40"
        >
          <span className={`grid h-11 w-11 place-items-center rounded-full ${colors}`}>
            <Icon d={icons[icon]} />
          </span>
          <h3 className="text-xs font-bold leading-snug text-indigo-950 sm:text-sm xl:text-base">
            {first} <span className="block">{second}</span>
          </h3>
        </li>
      ))}
    </ul>
  );
}

export default function BusinessKnowledge() {
  const t = useTranslations("BusinessKnowledge");
  const locale = useLocale();

  const toItems = (name: "inputs" | "results", styles: Style[]): Item[] => {
    const titles = t.raw(name) as [string, string][];
    return styles.map(([icon, colors], i) => [titles[i], icon, colors]);
  };

  return (
    <section className={`${urbanist.className} bg-blue-50 px-3 py-12 sm:px-4`}>
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-6 xl:gap-8">
        {/* heading comes first on mobile, sits in the middle on desktop */}
        <div className="mx-auto max-w-md text-center lg:order-2">
          <h2 className="text-balance text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl xl:leading-tight">
            <span className="bg-gradient-to-r from-purple-600 to-indigo-950 bg-clip-text text-transparent">
              {t("heading")}
            </span>
          </h2>
          <p className="mt-3 font-medium text-indigo-600">{t("subtitle")}</p>
          <p className="mt-3 leading-relaxed text-slate-600">
            {t("description")}
          </p>

          {/* plain HTML form: opens /ai-assistant?q=... without extra JavaScript */}
          <form
            action="/ai-assistant"
            className="mt-5 flex items-center gap-2 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-slate-400 shadow-md focus-within:ring-2 focus-within:ring-indigo-400"
          >
            <Icon d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.3-4.3" />
            <input
              type="search"
              name="q"
              required
              aria-label={t("searchLabel")}
              placeholder={t("searchPlaceholder")}
              className="min-w-0 flex-1 bg-transparent py-2 text-base text-slate-800 outline-none"
            />
            <button
              type="submit"
              aria-label={locale === "fr" ? "Rechercher" : "Search"}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-indigo-600 text-white transition-colors hover:bg-indigo-700"
            >
              <Icon d="M5 12h14M13 6l6 6-6 6" />
            </button>
          </form>
        </div>

        <Cards items={toItems("inputs", inputStyles)} className="lg:order-1" />
        <Cards items={toItems("results", resultStyles)} className="lg:order-3 lg:translate-y-3" />
      </div>
    </section>
  );
}