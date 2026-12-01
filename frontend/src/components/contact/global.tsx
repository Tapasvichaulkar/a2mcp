import Image from "next/image";
import { useTranslations } from "next-intl";

type FlagProps = { className?: string; label: string };

/* ---------- tiny inline flags ---------- */
function FlagFR({ className = "", label }: FlagProps) {
  return (
    <svg viewBox="0 0 30 20" className={className} role="img" aria-label={label}>
      <rect width="10" height="20" fill="#1e3a9f" />
      <rect x="10" width="10" height="20" fill="#ffffff" />
      <rect x="20" width="10" height="20" fill="#e5322d" />
    </svg>
  );
}

function FlagIN({ className = "", label }: FlagProps) {
  return (
    <svg viewBox="0 0 30 20" className={className} role="img" aria-label={label}>
      <rect width="30" height="6.67" fill="#ff9933" />
      <rect y="6.67" width="30" height="6.66" fill="#ffffff" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" strokeWidth="0.5" />
    </svg>
  );
}

// These are names of texts in the "GlobalPresence" section of the JSON files
const LOCATIONS = [
  {
    badge: "headquarters",
    title: "paris",
    description: "parisDescription",
    image: "/paris.webp",
    alt: "parisImageAlt",
    flagAlt: "parisFlagAlt",
    Flag: FlagFR,
  },
  {
    badge: "globalNetwork",
    title: "worldwide",
    description: "worldwideDescription",
    image: "/global.webp",
    alt: "globalImageAlt",
    flagAlt: "indiaFlagAlt",
    Flag: FlagIN,
  },
] as const;

export default function GlobalPresence() {
  const t = useTranslations("GlobalPresence");

  return (
    <section
      aria-labelledby="global-presence-title"
      className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="text-center">
          <span className="inline-block rounded-full border border-indigo-100 bg-indigo-50 px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] text-indigo-600 sm:text-sm">
            {t("badge")}
          </span>

          <h2
            id="global-presence-title"
            className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            {t("heading")}
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 md:grid-cols-2 lg:gap-8">
          {LOCATIONS.map(({ badge, title, description, image, alt, flagAlt, Flag }, i) => (
            <article
              key={title}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.07)]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <Image
                  src={image}
                  alt={t(alt)}
                  fill
                  sizes="(min-width: 1024px) 480px, (min-width: 768px) 45vw, 100vw"
                  quality={70}
                  priority={i === 0}
                  className="object-cover"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-indigo-600 shadow-sm backdrop-blur">
                  {t(badge)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="flex items-center gap-3 text-xl font-semibold text-slate-900">
                  <Flag
                    label={t(flagAlt)}
                    className="h-4 w-6 shrink-0 rounded-[2px] shadow-sm ring-1 ring-black/5"
                  />
                  {t(title)}
                </h3>

                <p className="mt-4 text-base leading-7 text-slate-500">
                  {t(description)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}