"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Outfit } from "next/font/google";
import { Calendar, Clock, CheckCircle2, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

const outfit = Outfit({ subsets: ["latin"], display: "swap" });

// "value" is sent to the backend (stays in English).
// "key" finds the text shown on screen in the JSON files.
const AREAS = [
  { key: "aiStrategy", value: "AI Strategy & Consulting" },
  { key: "automation", value: "Process Automation" },
  { key: "dataEngineering", value: "Data Engineering" },
  { key: "machineLearning", value: "Machine Learning" },
  { key: "customerExperience", value: "Customer Experience AI" },
  { key: "other", value: "Other" },
] as const;

const STEPS = ["review", "intro", "proposal"] as const;

const TIMES = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

// Shows 24-hour time in French, e.g. "01:00 PM" becomes "13:00"
function formatTime(time: string, locale: string) {
  if (locale !== "fr") return time;

  const [clock, period] = time.split(" ");
  const [hour, minute] = clock.split(":");
  const hour24 = (Number(hour) % 12) + (period === "PM" ? 12 : 0);

  return `${String(hour24).padStart(2, "0")}:${minute}`;
}

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-5 py-4 text-base text-slate-900 " +
  "placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none " +
  "focus:ring-4 focus:ring-indigo-500/15";

function Field({
  label,
  required,
  htmlFor,
  children,
}: {
  label: string;
  required?: boolean;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-sm font-medium text-slate-900">
        {label}
        {required && <span className="ml-0.5 text-indigo-600">*</span>}
      </label>
      {children}
    </div>
  );
}

/* ---------------- Discovery Call Popup ---------------- */

function DiscoveryCallModal({ onClose }: { onClose: () => void }) {
  const t = useTranslations("Contact");
  const tInfo = useTranslations("ContactInfo");
  const locale = useLocale();

  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<
    "modal.bookingError" | "genericError" | null
  >(null);
  const [selectedTime, setSelectedTime] = useState("");

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  async function handleBooking(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch(
        "http://localhost:5000/api/discovery-calls",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...data,
            duration: 30,
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        console.error("Discovery call failed:", result.message);
        setStatus("idle");
        setError("modal.bookingError");
        return;
      }

      setStatus("sent");
    } catch (error) {
      console.error("Discovery call error:", error);
      setStatus("idle");
      setError("genericError");
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="discovery-title"
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              {t("modal.meetingDuration")}
            </span>
            <h2
              id="discovery-title"
              className="mt-2 text-2xl font-bold text-slate-950"
            >
              {status === "sent"
                ? t("modal.requestReceived")
                : t("modal.bookTitle")}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("modal.close")}
            className="rounded-full bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "sent" ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" />

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              {t("modal.thankYou")}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              {t("modal.successMessage")}
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-7 w-full rounded-xl bg-indigo-600 px-6 py-4 font-semibold text-white hover:bg-indigo-700"
            >
              {t("modal.done")}
            </button>
          </div>
        ) : (
          <>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {t("modal.description")}
            </p>

            <form onSubmit={handleBooking} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t("fullName")} required htmlFor="call-name">
                  <input
                    id="call-name"
                    name="name"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder={t("namePlaceholder")}
                    className={inputClass}
                  />
                </Field>

                <Field label={t("workEmail")} required htmlFor="call-email">
                  <input
                    id="call-email"
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    autoComplete="email"
                    placeholder={t("emailPlaceholder")}
                    className={inputClass}
                  />
                </Field>

                <Field label={t("company")} required htmlFor="call-company">
                  <input
                    id="call-company"
                    name="company"
                    required
                    maxLength={150}
                    autoComplete="organization"
                    placeholder={t("companyPlaceholder")}
                    className={inputClass}
                  />
                </Field>

                <Field label={tInfo("phone")} required htmlFor="call-phone">
                  <input
                    id="call-phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength={25}
                    autoComplete="tel"
                    placeholder="+91 XXXXX XXXXX"
                    className={inputClass}
                  />
                </Field>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold text-slate-900">
                  <Calendar className="mr-2 inline h-4 w-4 text-indigo-600" />
                  {t("modal.chooseDate")}
                </p>

                <input
                  type="date"
                  name="date"
                  min={minDate}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold text-slate-900">
                  <Clock className="mr-2 inline h-4 w-4 text-indigo-600" />
                  {t("modal.chooseTime")}
                </p>

                <select
                  name="time"
                  required
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className={inputClass}
                >
                  <option value="">{t("modal.selectTime")}</option>
                  {TIMES.map((time) => (
                    <option key={time} value={time}>
                      {formatTime(time, locale)}
                    </option>
                  ))}
                </select>

                <p className="mt-2 text-xs text-slate-400">
                  {t("modal.timezone")}
                </p>
              </div>

              <Field label={t("modal.discussion")} htmlFor="call-message">
                <textarea
                  id="call-message"
                  name="message"
                  rows={3}
                  maxLength={1000}
                  placeholder={t("modal.messagePlaceholder")}
                  className={`${inputClass} resize-y`}
                />
              </Field>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
                >
                  {t(error)}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-2xl bg-indigo-600 px-6 py-4 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending"
                  ? t("modal.submitting")
                  : t("modal.requestCall")}
              </button>

              <p className="text-center text-xs text-slate-400">
                {t("modal.confirmationNote")}
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------- Contact Section ---------------- */

export default function ContactSection() {
  const t = useTranslations("Contact");

  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<"sendError" | "genericError" | null>(null);
  const [discoveryOpen, setDiscoveryOpen] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;

    setStatus("sending");
    setError(null);

    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("Contact request failed:", result.message);
        setStatus("idle");
        setError("sendError");
        return;
      }

      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error("Contact submission error:", error);

      setStatus("idle");
      setError("genericError");
    }
  }

  return (
    <section
      className={`${outfit.className} bg-blue-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-10`}
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          {t("heading")}
        </h2>

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[1.64fr_1fr] lg:items-start">
          {/* Contact Form */}
          <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-[0_2px_24px_rgba(15,23,42,0.04)] sm:p-10">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              {t("formTitle")}
            </h3>

            <p className="mt-2 text-base text-slate-500">
              {t("formDescription")}
            </p>

            {status === "sent" ? (
              <div
                role="status"
                className="mt-8 rounded-2xl bg-indigo-50 p-6 text-indigo-900"
              >
                <p className="text-lg font-medium">{t("messageSent")}</p>
                <p className="mt-1 text-sm text-indigo-800/80">
                  {t("messageSuccess")}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-8 grid gap-5 sm:grid-cols-2"
              >
                <Field label={t("fullName")} required htmlFor="name">
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Arnaud Thévenin"
                    className={inputClass}
                  />
                </Field>

                <Field label={t("company")} required htmlFor="company">
                  <input
                    id="company"
                    name="company"
                    required
                    autoComplete="organization"
                    placeholder="Acme Corp"
                    className={inputClass}
                  />
                </Field>

                <Field label={t("workEmail")} required htmlFor="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="arnaud@acme.com"
                    className={inputClass}
                  />
                </Field>

                <Field label={t("yourRole")} htmlFor="role">
                  <input
                    id="role"
                    name="role"
                    autoComplete="organization-title"
                    placeholder={t("rolePlaceholder")}
                    className={inputClass}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label={t("areaOfInterest")} htmlFor="area">
                    <select
                      id="area"
                      name="area"
                      defaultValue=""
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" disabled>
                        {t("selectOption")}
                      </option>
                      {AREAS.map((area) => (
                        <option key={area.key} value={area.value}>
                          {t(`areas.${area.key}`)}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="sm:col-span-2">
                  <Field
                    label={t("tellChallenge")}
                    required
                    htmlFor="message"
                  >
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder={t("messagePlaceholder")}
                      className={`${inputClass} resize-y`}
                    />
                  </Field>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-xl bg-red-50 p-4 text-sm text-red-700 sm:col-span-2"
                  >
                    {t(error)}
                  </div>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full rounded-2xl bg-indigo-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60 sm:w-auto sm:px-10"
                  >
                    {status === "sending" ? t("sending") : t("sendMessage")}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <aside className="flex flex-col gap-6">
            <div className="rounded-[2rem] bg-gradient-to-br from-indigo-600 to-violet-500 p-6 text-white shadow-xl shadow-indigo-500/25 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <Calendar className="h-6 w-6" />
              </div>

              <h3 className="mt-6 text-xl font-semibold sm:text-2xl">
                {t("discoveryCall")}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-white/80">
                {t("discoveryDescription")}
              </p>

              <button
                type="button"
                onClick={() => setDiscoveryOpen(true)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-base font-semibold text-indigo-700 transition hover:bg-indigo-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
              >
                {t("scheduleCall")} <span aria-hidden>→</span>
              </button>
            </div>

            <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-[0_2px_24px_rgba(15,23,42,0.04)] sm:p-8">
              <h3 className="text-lg font-semibold text-slate-950">
                {t("whatHappensNext")}
              </h3>

              <ol className="mt-6 flex flex-col gap-5">
                {STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-600">
                      {i + 1}
                    </span>

                    <div>
                      <p className="font-medium text-slate-950">
                        {t(`steps.${step}.title`)}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-500">
                        {t(`steps.${step}.description`)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>

      {discoveryOpen && (
        <DiscoveryCallModal onClose={() => setDiscoveryOpen(false)} />
      )}
    </section>
  );
}