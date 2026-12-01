"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useTranslations } from "next-intl";

// Backend API URL
const API_URL = "http://localhost:5000";

// Page to open after login
const DASHBOARD_PATH = "/admin-dashboard";

const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: EASE,
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

// Names of the error messages in the "AdminLogin" section of the JSON files
type LoginError =
  | "invalidCredentials"
  | "missingToken"
  | "backendError"
  | "generalError";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE },
  },
};

export default function AdminLoginPage() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const t = useTranslations("AdminLogin");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<LoginError | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        console.error("Login failed:", data.message);
        setError(
          res.status === 429 || res.status >= 500
            ? "generalError"
            : "invalidCredentials"
        );
        return;
      }

      if (!data.token) {
        setError("missingToken");
        return;
      }

      // Save authentication details
      localStorage.setItem("admin_token", data.token);

      if (data.admin) {
        localStorage.setItem("admin_user", JSON.stringify(data.admin));
      }

      // Show message for 2 seconds, then open dashboard
      setSuccess(true);

      setTimeout(() => {
        router.replace(DASHBOARD_PATH);
      }, 2000);
    } catch (err) {
      console.error("Login error:", err);
      setError(err instanceof TypeError ? "backendError" : "generalError");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-sky-100 via-blue-50 to-white px-4 py-10">
      {/* Background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(#93c5fd 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-400/40 blur-3xl"
        animate={
          reduceMotion ? undefined : { x: [0, 50, 0], y: [0, 40, 0] }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-sky-300/50 blur-3xl"
        animate={
          reduceMotion ? undefined : { x: [0, -60, 0], y: [0, -30, 0] }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-1/4 top-10 h-64 w-64 rounded-full bg-indigo-300/30 blur-3xl"
        animate={
          reduceMotion ? undefined : { x: [0, 30, 0], y: [0, 50, 0] }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Login Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="show"
        className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-blue-900/10 ring-1 ring-blue-100 lg:grid-cols-2"
      >
        {/* Brand Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 p-10 text-white lg:flex">
          <div
            aria-hidden
            className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10"
          />

          <div
            aria-hidden
            className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-sky-400/20"
          />

          <motion.div
            variants={itemVariants}
            className="relative flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-lg font-bold ring-1 ring-white/30">
              V
            </div>

            <span className="text-lg font-semibold tracking-tight">
              Valopt
            </span>
          </motion.div>

          <motion.div variants={itemVariants} className="relative">
            <h2 className="text-3xl font-semibold leading-tight">
              {t("brandHeading")}
            </h2>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-blue-100">
              {t("brandDescription")}
            </p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="relative text-xs text-blue-200"
          >
            {t("adminNotice")}
          </motion.p>
        </div>

        {/* Form Panel */}
        <div className="p-8 sm:p-10">
          <motion.div variants={itemVariants} className="mb-8">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow-lg shadow-blue-600/30 lg:hidden">
              V
            </div>

            <h1 className="text-2xl font-semibold text-[#0f2a5c]">
              {t("welcome")}
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              {t("description")}
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <motion.div variants={itemVariants}>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-[#1e3a6e]"
              >
                {t("email")}
              </label>

              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-blue-400">
                  <MailIcon />
                </span>

                <input
                  id="email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("emailPlaceholder")}
                  className="w-full rounded-xl border border-blue-100 bg-blue-50/50 py-3 pl-11 pr-4 text-sm text-[#0f2a5c] placeholder-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15"
                />
              </div>
            </motion.div>

            {/* Password */}
            <motion.div variants={itemVariants}>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-[#1e3a6e]"
              >
                {t("password")}
              </label>

              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-blue-400">
                  <LockIcon />
                </span>

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("passwordPlaceholder")}
                  className="w-full rounded-xl border border-blue-100 bg-blue-50/50 py-3 pl-11 pr-12 text-sm text-[#0f2a5c] placeholder-slate-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={
                    showPassword ? t("hidePassword") : t("showPassword")
                  }
                  className="absolute inset-y-0 right-0 flex items-center px-3.5 text-blue-400 transition hover:text-blue-600"
                >
                  <EyeIcon off={showPassword} />
                </button>
              </div>
            </motion.div>

            {/* Error Message */}
            <AnimatePresence initial={false}>
              {error && (
                <motion.p
                  key="error"
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="overflow-hidden rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-600"
                >
                  {t(error)}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Success Message */}
            {success && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="rounded-xl border border-green-200 bg-green-50 px-3.5 py-2.5 text-sm font-medium text-green-700"
              >
                ✓ {t("loginSuccess")}
              </motion.p>
            )}

            {/* Submit Button */}
            <motion.div variants={itemVariants}>
              <motion.button
                type="submit"
                disabled={loading || success}
                whileHover={loading || success ? undefined : { y: -1 }}
                whileTap={loading || success ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 outline-none transition hover:from-blue-500 hover:to-sky-500 focus-visible:ring-4 focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {(loading || success) && <Spinner />}
                {success
                  ? t("openingDashboard")
                  : loading
                    ? t("signingIn")
                    : t("signIn")}
              </motion.button>
            </motion.div>
          </form>

          <motion.p
            variants={itemVariants}
            className="mt-8 text-center text-sm text-slate-500"
          >
            <a
              href="/"
              className="font-medium text-blue-600 transition hover:text-blue-800"
            >
              {t("backToWebsite")}
            </a>
          </motion.p>
        </div>
      </motion.div>
    </main>
  );
}

/* ---------- Small Inline Icons ---------- */

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="m4 4 16 16" />}
    </svg>
  );
}

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="3"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}