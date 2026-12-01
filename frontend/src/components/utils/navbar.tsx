"use client";

import { useOptimistic, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

const LANGUAGES = [
  { code: "en", short: "EN", name: "English" },
  { code: "fr", short: "FR", name: "Français" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Navbar");

  // Moves the switch immediately, while the page text is loading
  const [activeLocale, setActiveLocale] = useOptimistic<string>(locale);

  const links = [
    { name: t("home"), href: "/" },
    { name: t("assistant"), href: "/ai-assistant" },
    { name: t("contact"), href: "/contact" },
    { name: t("admin"), href: "/admin" },
  ];

  function changeLanguage(value: string) {
    if (value === activeLocale) return;

    document.cookie = `locale=${value}; path=/; max-age=31536000; samesite=lax`;

    startTransition(() => {
      setActiveLocale(value);
      router.refresh();
    });
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        layoutRoot
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-sm backdrop-blur-md"
      >
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-20 sm:px-6 lg:px-8">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="whitespace-nowrap text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl"
            >
              A2MCP <span className="text-indigo-600">by Valopt</span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex xl:gap-3">
            {links.map((link, index) => {
              const active = pathname === link.href;

              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.08, ease: EASE }}
                >
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative block whitespace-nowrap rounded-xl px-3 py-2 text-[17px] font-semibold transition-colors duration-300 hover:bg-indigo-50 hover:text-indigo-600 xl:px-4 ${
                      active ? "text-indigo-600" : "text-slate-700"
                    }`}
                  >
                    {link.name}

                    {/* Hover line */}
                    {!active && (
                      <span className="absolute inset-x-3 bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-indigo-300 transition-transform duration-300 group-hover:scale-x-100" />
                    )}

                    {/* Active line slides between links */}
                    {active && (
                      <motion.span
                        layoutId="active-link"
                        transition={{ duration: 0.35, ease: EASE }}
                        className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-indigo-600"
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* EN / FR Toggle */}
            <div
              role="group"
              aria-label={t("language")}
              className="relative grid grid-cols-2 rounded-full border border-indigo-200 bg-indigo-50 p-1 shadow-sm"
            >
              {/* Sliding white pill */}
              <motion.span
                aria-hidden
                initial={false}
                animate={{ x: activeLocale === "fr" ? "100%" : "0%" }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute bottom-1 left-1 top-1 w-[calc(50%-0.25rem)] rounded-full bg-white shadow-md"
              />

              {LANGUAGES.map((language) => (
                <button
                  key={language.code}
                  type="button"
                  onClick={() => changeLanguage(language.code)}
                  disabled={pending}
                  aria-pressed={activeLocale === language.code}
                  aria-label={language.name}
                  className={`relative w-10 cursor-pointer rounded-full py-1.5 text-sm font-bold transition-colors duration-300 disabled:cursor-wait sm:w-14 sm:py-2 sm:text-base ${
                    activeLocale === language.code
                      ? "text-indigo-600"
                      : "text-slate-600 hover:text-indigo-600"
                  }`}
                >
                  {language.short}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-xl border border-slate-200 transition-colors hover:bg-indigo-50 lg:hidden"
              aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={menuOpen}
            >
              {/* Three lines turn into a cross */}
              <motion.span
                initial={false}
                animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="h-0.5 w-5 rounded-full bg-slate-700"
              />
              <motion.span
                initial={false}
                animate={{ opacity: menuOpen ? 0 : 1 }}
                className="h-0.5 w-5 rounded-full bg-slate-700"
              />
              <motion.span
                initial={false}
                animate={
                  menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }
                }
                className="h-0.5 w-5 rounded-full bg-slate-700"
              />
            </motion.button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
            >
              <div className="flex flex-col gap-1 px-3 py-3 sm:px-6">
                {links.map((link, index) => {
                  const active = pathname === link.href;

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.07, ease: EASE }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-xl px-4 py-3 text-lg font-semibold transition-colors hover:bg-indigo-50 hover:text-indigo-600 ${
                          active
                            ? "bg-indigo-50 text-indigo-600"
                            : "text-slate-700"
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </MotionConfig>
  );
}