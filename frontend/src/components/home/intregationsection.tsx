import { Urbanist } from "next/font/google";
import { useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"] });

type Integration = { emoji: string; label: string };

const outerKeys = [
  { emoji: "🎧", key: "supportDesk" },
  { emoji: "📐", key: "projectPlanning" },
  { emoji: "☁️", key: "cloudPlatform" },
  { emoji: "✨", key: "aiAssistant" },
  { emoji: "🔍", key: "dataWarehouse" },
  { emoji: "📝", key: "docsNotes" },
  { emoji: "🍃", key: "documentDatabase" },
  { emoji: "🔥", key: "languageModels" },
  { emoji: "🤖", key: "aiAgents" },
  { emoji: "👥", key: "teamChat" },
  { emoji: "🔷", key: "devops" },
  { emoji: "🚀", key: "deployments" },
];

const innerKeys = [
  { emoji: "🧲", key: "marketingCrm" },
  { emoji: "🧠", key: "aiModels" },
  { emoji: "📋", key: "issueTracking" },
  { emoji: "📊", key: "spreadsheets" },
  { emoji: "📦", key: "marketplace" },
  { emoji: "🌩️", key: "salesCloud" },
  { emoji: "💼", key: "salesPipeline" },
  { emoji: "🐘", key: "sqlDatabase" },
];

type OrbitProps = {
  items: Integration[];
  className: string;
  duration: number;
  offset?: number;
  reverse?: boolean;
};

function Orbit({
  items,
  className,
  duration,
  offset = 0,
  reverse = false,
}: OrbitProps) {
  const spin =
    "animate-spin group-hover:[animation-play-state:paused] motion-reduce:animate-none";

  return (
    <div
      className={`absolute rounded-full border border-dashed border-slate-200 ${spin} ${className}`}
      style={{
        animationDuration: `${duration}s`,
        animationDirection: reverse ? "reverse" : "normal",
      }}
    >
      {items.map((item, index) => {
        const angle =
          ((offset + (360 / items.length) * index) * Math.PI) / 180;

        const left = 50 + 50 * Math.sin(angle);
        const top = 50 - 50 * Math.cos(angle);

        return (
          <div
            key={item.label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${left}%`,
              top: `${top}%`,
            }}
          >
            <div
              role="img"
              aria-label={item.label}
              title={item.label}
              className={`flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm shadow-[0_3px_12px_rgba(15,23,42,0.10)] sm:h-9 sm:w-9 sm:text-lg lg:h-10 lg:w-10 ${spin}`}
              style={{
                animationDuration: `${duration}s`,
                animationDirection: reverse ? "normal" : "reverse",
              }}
            >
              {item.emoji}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function IntegrationsSection() {
  const t = useTranslations("IntegrationsSection");

  const outerOrbit: Integration[] = outerKeys.map(({ emoji, key }) => ({
    emoji,
    label: t(`integrations.${key}`),
  }));

  const innerOrbit: Integration[] = innerKeys.map(({ emoji, key }) => ({
    emoji,
    label: t(`integrations.${key}`),
  }));

  const gradientText =
    "bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent";

  return (
    <section
      className={`${urbanist.className} w-full overflow-hidden bg-white py-12 sm:py-14 lg:py-16`}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">

        {/* Left Content */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400 px-3 py-1 text-xs font-semibold tracking-wide text-violet-600 sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
            {t("label")}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            {t("titleStart")}{" "}
            <span className={gradientText}>{t("titleHighlight1")}</span>
            <br />
            {t("titleMiddle")}{" "}
            <span className={gradientText}>{t("titleHighlight2")}</span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-500 sm:text-base lg:mx-0">
            {t("description")}
          </p>
        </div>

        {/* Right Orbit Animation */}
        <div className="group relative mx-auto aspect-square w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[460px]">
          <Orbit items={outerOrbit} className="inset-[4%]" duration={50} />

          <Orbit
            items={innerOrbit}
            className="inset-[21.5%]"
            duration={35}
            offset={8}
            reverse
          />

          {/* Center Logo */}
          <div className="absolute left-1/2 top-1/2 flex aspect-square w-[23%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[4px] border-indigo-200/70 bg-white shadow-md sm:border-[6px]">
            <span
              role="img"
              aria-label="Valopt"
              className="text-2xl sm:text-4xl"
            >
              👁️
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}