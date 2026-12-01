import Image from "next/image";
import { Urbanist } from "next/font/google";
import { useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"], display: "swap" });

/* x and y = centre of each icon on desktop, as % of the half circle */
const features = [
  {
    x: 19.3,
    y: 84.3,
    icon: "M12 5a3 3 0 0 0-6 .5A3.5 3.5 0 0 0 4 11a3.5 3.5 0 0 0 2 6 3 3 0 0 0 6 1zm0 0a3 3 0 0 1 6 .5 3.5 3.5 0 0 1 2 5.5 3.5 3.5 0 0 1-2 6 3 3 0 0 1-6 1",
  },
  {
    x: 28.6,
    y: 45.9,
    icon: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01",
  },
  {
    x: 50.7,
    y: 25.6,
    icon: "M12 7v14M3 18V4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v14h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
  },
  {
    x: 72.8,
    y: 50.3,
    icon: "M2 3h3l3 12h10l3-8H6M9 20h.01M18 20h.01",
  },
  {
    x: 81.4,
    y: 84.3,
    icon: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2",
  },
];

export default function Capabilities() {
  const t = useTranslations("Capabilities");
  const titles = t.raw("features") as [string, string][];

  // The first sentence is dark, the rest of the heading is violet
  const [firstSentence, ...rest] = t("heading").split(". ");

  return (
    <section className={`${urbanist.className} overflow-hidden bg-white px-4 py-10 text-slate-900`}>
      <header className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          {firstSentence}. <span className="block text-violet-600">{rest.join(". ")}</span>
        </h2>
        <p className="mt-3 text-base text-slate-500 lg:text-lg">
          {t("description")}
        </p>
      </header>

      <div className="relative mx-auto mt-8 max-w-[1300px]">
        <div className="relative aspect-[2/1]">
          {/* two half circles */}
          <div aria-hidden="true" className="absolute inset-0 rounded-t-full bg-blue-50/60" />
          <div aria-hidden="true" className="absolute bottom-0 left-[21.6%] h-[55%] w-[56.8%] rounded-t-full bg-blue-100/60" />

          {/* file location: public/images/robo1.webp */}
          <div className="absolute -bottom-[1%] left-[20.5%] h-[77%] w-[68%]">
            <Image
              src="/robo1.webp"
              alt={t("imageAlt")}
              fill
              sizes="(min-width: 860px) 415px, 48vw"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        {/* mobile: two-column list under the robot. tablet and desktop: placed on the arc */}
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 md:absolute md:inset-0 md:m-0 md:block">
          {features.map((f, i) => (
            <li
              key={f.x}
              className="flex flex-col items-center gap-2 text-center last:col-span-2 md:absolute md:w-max md:-translate-x-1/2 md:-translate-y-[calc(100%-1.5rem)] lg:-translate-y-[calc(100%-1.75rem)]"
              style={{ left: `${f.x}%`, top: `${f.y}%` }}
            >
              <h3 className="text-sm font-semibold leading-snug text-slate-800 lg:text-base">
                {titles[i]?.[0]} <br />
                {titles[i]?.[1]}
              </h3>
              <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-sky-400 bg-gradient-to-br from-blue-900 to-slate-900 text-white shadow-[0_0_0_6px_rgba(186,230,253,0.35)] transition-transform hover:scale-110 lg:h-14 lg:w-14">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                >
                  <path d={f.icon} />
                </svg>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}