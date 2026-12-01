"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  type Variants,
} from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

const API_URL = "http://localhost:5000";

// Your login page is app/admin/page.tsx
const LOGIN_PATH = "/admin";

type Status = "pending" | "accepted" | "rejected";

type DemoRequest = {
  id: string;
  name: string;
  email: string;
  date: string;
  message: string;
  status: Status;
  createdAt: string;
};

type BackendBooking = Partial<DemoRequest> & { _id?: string };

type Stats = {
  conversations: number;
  conversationsToday: number;
};

const STATUS_STYLES: Record<Status, { badge: string; dot: string }> = {
  pending: {
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    dot: "bg-amber-500",
  },
  accepted: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    dot: "bg-emerald-500",
  },
  rejected: {
    badge: "bg-red-50 text-red-700 ring-red-200",
    dot: "bg-red-500",
  },
};

const FILTERS: (Status | "all")[] = ["all", "pending", "accepted", "rejected"];

// Names of the error messages in "AdminDashboard.messages" in the JSON files
type DashboardError =
  | "fetchRequestsError"
  | "fetchStatsError"
  | "invalidResponse"
  | "generalLoadError"
  | "updateError"
  | "updateFailed";

const EASE = [0.22, 1, 0.36, 1] as const;

const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

function formatDate(iso: string, locale: string, emptyText: string) {
  if (!iso) return emptyText;

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return iso;

  return date.toLocaleDateString(locale === "fr" ? "fr-FR" : "en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("AdminDashboard");

  const [ready, setReady] = useState(false);
  const [adminName, setAdminName] = useState("Admin");
  const [requests, setRequests] = useState<DemoRequest[]>([]);
  const [stats, setStats] = useState<Stats>({
    conversations: 0,
    conversationsToday: 0,
  });

  const [filter, setFilter] = useState<Status | "all">("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<DashboardError | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    router.replace(LOGIN_PATH);
  }, [router]);

  // Protect admin page
  useEffect(() => {
    const token = localStorage.getItem("admin_token");

    if (!token) {
      router.replace(LOGIN_PATH);
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem("admin_user") || "{}");
      setAdminName(user?.name || user?.email || "Admin");
    } catch {
      // Keep the default name
    }

    setReady(true);
  }, [router]);

  // Fetch actual MongoDB data
  // silent = refresh data without showing the loading skeleton
  const load = useCallback(
    async (silent = false) => {
      const token = localStorage.getItem("admin_token");

      if (!token) {
        logout();
        return;
      }

      if (silent) setRefreshing(true);
      else setLoading(true);
      setError(null);

      try {
        const options: RequestInit = {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        };

        const [reqRes, statsRes] = await Promise.all([
          fetch(`${API_URL}/api/admin/requests`, options),
          fetch(`${API_URL}/api/admin/stats`, options),
        ]);

        if ([reqRes.status, statsRes.status].some((s) => s === 401 || s === 403)) {
          logout();
          return;
        }

        if (!reqRes.ok) {
          setError("fetchRequestsError");
          return;
        }

        if (!statsRes.ok) {
          setError("fetchStatsError");
          return;
        }

        const requestsData = await reqRes.json();
        const statsData: Partial<Stats> = await statsRes.json();

        if (!Array.isArray(requestsData)) {
          setError("invalidResponse");
          return;
        }

        setRequests(
          (requestsData as BackendBooking[]).map((booking) => ({
            id: booking.id || booking._id || "",
            name: booking.name || "",
            email: booking.email || "",
            date: booking.date || "",
            message: booking.message || "",
            status: booking.status || "pending",
            createdAt: booking.createdAt || "",
          }))
        );

        setStats({
          conversations: statsData.conversations || 0,
          conversationsToday: statsData.conversationsToday || 0,
        });
      } catch (err) {
        console.error("Admin dashboard error:", err);

        setError("generalLoadError");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [logout]
  );

  useEffect(() => {
    if (!ready) return;

    load();
  }, [ready, load]);

  // Update booking status in MongoDB
  async function updateStatus(id: string, status: Status) {
    const token = localStorage.getItem("admin_token");

    if (!token) {
      logout();
      return;
    }

    const previous = requests;

    setUpdatingId(id);
    setError(null);

    // Update UI immediately
    setRequests((list) =>
      list.map((r) => (r.id === id ? { ...r, status } : r))
    );

    try {
      const res = await fetch(`${API_URL}/api/admin/requests/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      if (res.status === 401 || res.status === 403) {
        logout();
        return;
      }

      const result = await res.json();

      if (!res.ok || !result.success) {
        console.error("Status update failed:", result.message);
        setRequests(previous);
        setError("updateError");
        return;
      }

      // Reload actual data from backend without flicker
      await load(true);
    } catch (err) {
      console.error("Status update error:", err);

      setRequests(previous);

      setError("updateFailed");
    } finally {
      setUpdatingId(null);
    }
  }

  // Dashboard counts
  const counts = useMemo(
    () => ({
      all: requests.length,
      pending: requests.filter((r) => r.status === "pending").length,
      accepted: requests.filter((r) => r.status === "accepted").length,
      rejected: requests.filter((r) => r.status === "rejected").length,
    }),
    [requests]
  );

  // Search and filter
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();

    return requests.filter((r) => {
      const matchesFilter = filter === "all" || r.status === filter;

      const matchesSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [requests, filter, search]);

  if (!ready) return null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-slate-50 to-white">
        {/* Navbar */}
        <motion.header
          initial={{ y: -64, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="sticky top-0 z-20 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-600 text-white shadow-lg shadow-blue-900/20"
        >
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-bold text-blue-700 shadow-md">
                V
              </div>

              <div className="leading-tight">
                <p className="text-lg font-semibold tracking-tight">{t("brand")}</p>
                <p className="text-xs text-blue-200">{t("title")}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => load(true)}
                disabled={loading || refreshing}
                aria-label={t("refresh")}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/20 transition hover:bg-white/20 disabled:opacity-60"
              >
                <Icon
                  className={refreshing ? "animate-spin" : ""}
                  path="M20 11a8 8 0 1 0-2.3 5.7M20 5v6h-6"
                />
              </button>

              <div className="hidden items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 ring-1 ring-white/20 md:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-300 text-xs font-bold uppercase text-blue-900">
                  {adminName.charAt(0)}
                </span>
                <span className="max-w-[180px] truncate text-sm">
                  {adminName}
                </span>
              </div>

              <button
                type="button"
                onClick={logout}
                className="flex h-9 items-center gap-2 rounded-lg bg-white px-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50 active:scale-95"
              >
                <Icon path="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
                {t("logout")}
              </button>
            </div>
          </div>
        </motion.header>

        <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
          {/* Welcome */}
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <h1 className="text-2xl font-semibold text-blue-950">
              {t("welcome")}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {t("description")}
            </p>
          </motion.div>

          {/* Stats */}
          <motion.section
            variants={gridVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            <StatCard
              label={t("stats.demoRequests")}
              value={counts.all}
              tone="bg-blue-600"
              icon="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
            />
            <StatCard
              label={t("stats.pending")}
              value={counts.pending}
              tone="bg-amber-500"
              icon="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
            <StatCard
              label={t("stats.accepted")}
              value={counts.accepted}
              tone="bg-emerald-500"
              icon="m8 12 3 3 5-6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
            <StatCard
              label={t("stats.sandboxConversations")}
              value={stats.conversations}
              hint={t("stats.today", { count: stats.conversationsToday })}
              tone="bg-sky-500"
              icon="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"
            />
          </motion.section>

          {/* Requests table */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className="overflow-hidden rounded-2xl bg-white shadow-xl shadow-blue-900/5 ring-1 ring-blue-100"
          >
            <div className="flex flex-col gap-3 border-b border-blue-100 p-4 lg:flex-row lg:items-center lg:justify-between">
              <h2 className="text-base font-semibold text-blue-950">
                {t("requestsTitle")}
              </h2>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  aria-label={t("searchLabel")}
                  className="w-full rounded-xl border border-blue-100 bg-blue-50/50 px-3.5 py-2 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/15 sm:w-60"
                />

                <div className="flex gap-1 overflow-x-auto rounded-xl bg-blue-50 p-1">
                  {FILTERS.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setFilter(value)}
                      aria-pressed={filter === value}
                      className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                        filter === value
                          ? "text-white"
                          : "text-blue-900/70 hover:text-blue-900"
                      }`}
                    >
                      {filter === value && (
                        <motion.span
                          layoutId="active-filter"
                          transition={{ duration: 0.3, ease: EASE }}
                          className="absolute inset-0 rounded-lg bg-blue-600 shadow-md shadow-blue-600/30"
                        />
                      )}
                      <span className="relative">
                        {t(`filters.${value}`)}
                        <span className="ml-1.5 text-xs opacity-70">
                          {counts[value]}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="m-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
              >
                {t(`messages.${error}`)}
              </motion.p>
            )}

            {loading ? (
              <div role="status" className="space-y-3 p-4">
                <span className="sr-only">{t("messages.loading")}</span>
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-14 animate-pulse rounded-xl bg-blue-50"
                  />
                ))}
              </div>
            ) : visible.length === 0 ? (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-12 text-center text-sm text-slate-500"
              >
                {t("messages.empty")}
              </motion.p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="bg-blue-50/70 text-xs uppercase tracking-wide text-blue-900/70">
                    <tr>
                      <th className="px-4 py-3 font-semibold">{t("table.name")}</th>
                      <th className="px-4 py-3 font-semibold">{t("table.demoDate")}</th>
                      <th className="px-4 py-3 font-semibold">{t("table.message")}</th>
                      <th className="px-4 py-3 font-semibold">{t("table.status")}</th>
                      <th className="px-4 py-3 text-right font-semibold">
                        {t("table.actions")}
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-blue-50">
                    <AnimatePresence>
                      {visible.map((r) => {
                        const status: Status = STATUS_STYLES[r.status]
                          ? r.status
                          : "pending";
                        const style = STATUS_STYLES[status];
                        const busy = updatingId !== null;

                        return (
                          <motion.tr
                            key={r.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="align-top transition-colors hover:bg-blue-50/50"
                          >
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-sm font-semibold uppercase text-white">
                                  {r.name.charAt(0) || "?"}
                                </span>
                                <div>
                                  <div className="font-medium text-blue-950">
                                    {r.name}
                                  </div>
                                  <a
                                    href={`mailto:${r.email}`}
                                    className="text-slate-500 hover:text-blue-600"
                                  >
                                    {r.email}
                                  </a>
                                </div>
                              </div>
                            </td>

                            <td className="whitespace-nowrap px-4 py-3.5 text-slate-700">
                              {formatDate(
                                r.date,
                                locale,
                                t("messages.notSpecified")
                              )}
                              <div className="text-xs text-slate-400">
                                {t("table.sent", {
                                  date: formatDate(
                                    r.createdAt,
                                    locale,
                                    t("messages.notSpecified")
                                  ),
                                })}
                              </div>
                            </td>

                            <td className="max-w-xs break-words px-4 py-3.5 text-slate-600">
                              {r.message}
                            </td>

                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium capitalize ring-1 ring-inset ${style.badge}`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                                />
                                {t(`filters.${status}`)}
                              </span>
                            </td>

                            <td className="px-4 py-3.5">
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  disabled={busy || r.status === "accepted"}
                                  onClick={() => updateStatus(r.id, "accepted")}
                                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-blue-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  {t("buttons.accept")}
                                </button>
                                <button
                                  type="button"
                                  disabled={busy || r.status === "rejected"}
                                  onClick={() => updateStatus(r.id, "rejected")}
                                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  {t("buttons.reject")}
                                </button>
                                <button
                                  type="button"
                                  disabled={busy || r.status === "pending"}
                                  onClick={() => updateStatus(r.id, "pending")}
                                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  {t("buttons.reset")}
                                </button>
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            )}
          </motion.section>
        </main>
      </div>
    </MotionConfig>
  );
}

function Icon({
  path,
  className = "",
}: {
  path: string;
  className?: string;
}): ReactNode {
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
      className={className}
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}

function StatCard({
  label,
  value,
  hint,
  tone,
  icon,
}: {
  label: string;
  value: number;
  hint?: string;
  tone: string;
  icon: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="rounded-2xl bg-white p-4 shadow-lg shadow-blue-900/5 ring-1 ring-blue-100 sm:p-5"
    >
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${tone}`}
      >
        <Icon path={icon} />
      </div>

      <p className="mt-4 text-3xl font-semibold text-blue-950">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>

      {hint && <p className="mt-1 text-xs text-blue-600">{hint}</p>}
    </motion.div>
  );
}