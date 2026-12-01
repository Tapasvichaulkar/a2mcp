import Link from "next/link";
import { Urbanist } from "next/font/google";
import { useTranslations } from "next-intl";

const urbanist = Urbanist({ subsets: ["latin"], display: "swap" });

export default function CallToAction() {
  const t = useTranslations("KnowledgeCTA");

  return (
    <section className={`${urbanist.className} overflow-hidden bg-white px-4 py-10 text-neutral-900`}>
      <div className="relative mx-auto max-w-[1100px]">
        {/* soft glows: plain gradients are cheaper to draw than blur filters */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 bg-[radial-gradient(closest-side,rgb(186_230_253/0.7),transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-32 h-80 w-80 bg-[radial-gradient(closest-side,rgb(199_210_254/0.6),transparent)]"
        />

        <div className="relative rounded-3xl bg-slate-100/50 px-5 py-12 text-center sm:py-16">
          <p className="inline-block rounded-full border border-blue-500 px-5 py-1.5 text-xs uppercase text-blue-600">
            {t("badge")}
          </p>

          <h2 className="mt-5 text-balance text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl lg:leading-tight">
            {t("heading")}{" "}
            <span className="block">
              <span className="bg-gradient-to-r from-fuchsia-600 via-purple-700 to-indigo-950 bg-clip-text text-transparent">
                {t("highlight")}
              </span>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-slate-700 lg:text-lg">
            {t("description")}
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-10 py-3.5 text-lg font-bold shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none"
          >
            {t("button")}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}