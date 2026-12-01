import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="border-t border-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-7 sm:px-6 sm:py-8 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="font-bold text-[#17213B]">
          A2MCP by Valopt
        </p>

        <p className="text-xs text-slate-500 sm:text-sm">
          {t("copyright", { year: new Date().getFullYear() })}
        </p>

        <div className="flex gap-5 text-sm text-slate-500">
          <a href="/privacy" className="hover:text-blue-600">
            {t("privacy")}
          </a>

          <a href="/terms" className="hover:text-blue-600">
            {t("terms")}
          </a>
        </div>
      </div>
    </footer>
  );
}