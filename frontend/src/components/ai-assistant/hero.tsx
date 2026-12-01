import Image from "next/image";
import Link from "next/link";
import { Urbanist } from "next/font/google";
import { useLocale, useTranslations } from "next-intl";
import BookDemoButton from "../home/bookdemo";

const urbanist = Urbanist({ subsets: ["latin"], display: "swap" });

// Monday 7 Dec 2026 to Sunday 13 Dec 2026
const DAYS = {
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  fr: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"],
};

const icons = {
  chat: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  rocket:
    "M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1zM12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2zM9 12H4s.5-3 2-4c1.6-1.1 5 0 5 0m1 7v5s3-.5 4-2c1.1-1.6 0-5 0-5",
  cart: "M2 3h3l3 12h10l3-8H6M9 20h.01M18 20h.01",
};

function Icon({ name, className = "" }: { name: keyof typeof icons; className?: string }) {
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
      <path d={icons[name]} />
    </svg>
  );
}

function Badge({ name, className }: { name: keyof typeof icons; className: string }) {
  return (
    <span className={`absolute grid aspect-square w-[6%] place-items-center text-white shadow-lg ${className}`}>
      <Icon name={name} className="w-1/2" />
    </span>
  );
}

export default function Hero() {
  const t = useTranslations("HeroSection");
  const locale = useLocale();
  const days = DAYS[locale === "fr" ? "fr" : "en"];

  return (
    <section
      className={`${urbanist.className} relative overflow-hidden bg-gradient-to-b from-sky-200 via-sky-50 to-white`}
    >
      <div className="mx-auto grid max-w-[1800px] items-center gap-8 px-5 py-12 sm:px-10 lg:grid-cols-[45%_55%] lg:gap-0 lg:py-0 lg:pl-16 lg:pr-0">
        {/* Left: text */}
        <div className="text-center lg:text-left">
          <p className="inline-block rounded-full border border-blue-500 px-5 py-2 text-xs uppercase text-blue-600 sm:px-8 sm:py-3 sm:text-sm">
            {t("badge")}
          </p>

          <h1 className="mt-6 text-[clamp(2.25rem,4.1vw,4.75rem)] font-bold leading-[1.2] text-neutral-900">
            {t("headingStart")}{" "}
            <span className="bg-gradient-to-br from-fuchsia-600 via-purple-700 to-indigo-950 bg-clip-text text-transparent">
              {t("headingHighlight")}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-800 sm:text-xl lg:mx-0 2xl:text-3xl">
            {t("description")}
          </p>

           <BookDemoButton
                      className="mt-9 inline-flex rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-600/30"
                    >
                      {t("bookDemo")}
                    </BookDemoButton>
        </div>

        {/* Right: visual. All sizes use % and cqw, so it scales as one picture */}
        <div className="relative mx-auto aspect-[1040/840] w-full max-w-2xl [container-type:inline-size] lg:max-w-none">
          <svg aria-hidden="true" viewBox="860 0 1040 840" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="hero-coral" x1="0" y1="0" x2="0.5" y2="1">
                <stop stopColor="#ea8076" />
                <stop offset="1" stopColor="#e23c76" />
              </linearGradient>
              <linearGradient id="hero-purple" x1="1" y1="0" x2="0" y2="1">
                <stop stopColor="#d386c8" />
                <stop offset="1" stopColor="#9c6fd0" />
              </linearGradient>
            </defs>
            <circle cx="1470" cy="458" r="378" fill="none" stroke="#9b6bd3" strokeWidth="2" strokeDasharray="7 7" />
            <path fill="url(#hero-coral)" d="M1223 390C1223 270 1305 182 1405 182C1500 182 1575 240 1582 290Z" />
            <path fill="url(#hero-purple)" d="M1210 495L1620 345Q1655 390 1655 450C1655 575 1555 676 1432 676C1325 676 1232 600 1210 495Z" />
            <path fill="url(#hero-coral)" d="M1030 600Q1022 585 1045 580L1140 558Q1155 555 1165 570C1225 665 1325 723 1440 723C1630 723 1775 575 1790 400Q1792 385 1805 380L1900 353V500C1870 715 1675 872 1450 872C1260 872 1095 765 1030 600Z" />
          </svg>

          {/* Put your transparent cut-out photo at: public/images/hero-woman.webp */}
          <div className="absolute left-[32%] top-[14%] h-[70%] w-[45%]">
            <Image
              src="/Girl.webp"
              alt={t("customerImageAlt")}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 20vw, 35vw"
              className="object-contain object-bottom"
            />
          </div>

          <Badge name="chat" className="left-[46%] top-[9%] rounded-full bg-rose-500" />
          <Badge name="rocket" className="left-[28%] top-[24%] rounded-full bg-purple-500" />

          {/* Chat card */}
          <div className="absolute left-[3%] top-[43%] hidden w-[31%] -rotate-[14deg] space-y-[1.2cqw] rounded-[3cqw] bg-white/80 p-[2.2cqw] text-[1.7cqw] text-neutral-800 shadow-xl sm:block">
            <p className="w-fit rounded-[1.5cqw] bg-white px-[1.5cqw] py-[1cqw] shadow">{t("chatGreeting")}</p>
            <p className="ml-auto w-fit rounded-[1.5cqw] bg-blue-600 px-[1.5cqw] py-[1cqw] text-white">{t("chatReply")}</p>
          </div>
          <Badge name="chat" className="left-[0.5%] top-[54%] hidden -rotate-[14deg] rounded-[1.3cqw] bg-purple-400 sm:grid" />

          {/* Calendar card */}
          <div className="absolute right-[2%] top-[8%] w-[28%] -rotate-[14deg] rounded-[3cqw] bg-white/90 p-[1.8cqw] text-[1.7cqw] text-neutral-700 shadow-xl">
            <p className="w-fit rounded-full bg-blue-600 px-[2cqw] py-[0.7cqw] font-bold text-white">{t("weeklySchedule")}</p>
            <p className="mt-[1.5cqw] font-bold uppercase tracking-widest text-blue-600">{t("month")}</p>
            <ul className="mt-[0.8cqw] grid grid-cols-7 text-center">
              {days.map((day, i) => (
                <li key={day}>
                  <span className="block text-[1.2cqw] uppercase">{day}</span>
                  <span
                    className={`mx-auto grid aspect-square w-[3cqw] place-items-center rounded-full ${i === 4 ? "bg-blue-600 text-white" : ""}`}
                  >
                    {i + 7}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-[1cqw] rounded-full bg-blue-600 py-[0.6cqw] text-center text-[1.5cqw] font-bold text-white">
              {t("strategySession")}
            </p>
            <div className="mt-[1cqw] rounded-[2cqw] bg-white px-[2cqw] py-[1cqw] shadow">
              <p className="font-bold">{t("sessionDate")}</p>
              <p className="text-[1.3cqw]">{t("sessionName")}</p>
            </div>
          </div>

          {/* Product card */}
          <div className="absolute bottom-[6%] right-[1%] w-[35%] -rotate-[14deg] rounded-[3cqw] bg-white/85 p-[2cqw] text-[1.7cqw] text-neutral-800 shadow-xl">
  <p className="flex items-center gap-[1cqw]">
    <span className="grid aspect-square w-[3.8cqw] shrink-0 place-items-center rounded-full bg-blue-600 text-white">
      <Icon name="cart" className="w-1/2" />
    </span>
    {t("productSuggestion")}
  </p>

  <div className="mt-[1.5cqw] grid grid-cols-2 gap-[1.5cqw] text-center font-bold">
    {[
      {
        price: "$129.99",
        image:
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&auto=format&fit=crop",
        name: t("products.headphones"),
      },
      {
        price: "$49.99",
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop",
        name: t("products.watch"),
      },
    ].map((product) => (
      <div
        key={product.price}
        className="overflow-hidden rounded-[1.5cqw] bg-white p-[1cqw] shadow"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-[6cqw] w-full rounded-[1cqw] object-cover"
        />
        <p className="mt-[0.5cqw]">{product.price}</p>
      </div>
    ))}
  </div>
</div>
        </div>
      </div>
    </section>
  );
}