"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  Briefcase,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  MessageSquare,
  Moon,
  Sun,
  Sunrise,
  User,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

/* ---------------- Data ---------------- */

type Product = {
  // "id" finds the text in the "BookDemo.products" section of the JSON files
  id: "ai360" | "assistant" | "engage" | "general" | "services";
  // "name" is sent to the backend (stays in English)
  name: string;
  icon: LucideIcon;
};

const products: Product[] = [
  { id: "ai360", name: "Valopt AI 360", icon: ClipboardList },
  { id: "assistant", name: "Valopt AI Assistant", icon: Zap },
  { id: "engage", name: "Valopt AI Engage", icon: Briefcase },
  { id: "general", name: "General Inquiry", icon: MessageSquare },
  { id: "services", name: "Valopt Services", icon: Wrench },
];

/* Times are 24-hour, in visitor's local time */
const timeGroups: {
  label: "morning" | "afternoon" | "evening";
  icon: LucideIcon;
  color: string;
  slots: string[];
}[] = [
  {
    label: "morning",
    icon: Sunrise,
    color: "text-slate-400",
    slots: ["09:00", "09:30", "10:00", "11:00"],
  },
  {
    label: "afternoon",
    icon: Sun,
    color: "text-orange-400",
    slots: ["13:00", "13:30", "14:00", "14:30", "15:00"],
  },
  {
    label: "evening",
    icon: Moon,
    color: "text-slate-400",
    slots: ["17:00", "17:30"],
  },
];

const CLOSED_DAYS = [0];

const allSlots = timeGroups.flatMap((group) => group.slots);

/* ---------------- Helpers ---------------- */

function isSlotOpen(date: Date, slot: string) {
  const [hours, minutes] = slot.split(":").map(Number);
  const start = new Date(date);

  start.setHours(hours, minutes, 0, 0);

  return start.getTime() > Date.now();
}

const isDateOpen = (date: Date) =>
  !CLOSED_DAYS.includes(date.getDay()) &&
  allSlots.some((slot) => isSlotOpen(date, slot));

function getNextAvailableDate(): Date | null {
  const today = new Date();

  for (let i = 0; i < 90; i++) {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + i
    );

    if (isDateOpen(date)) {
      return date;
    }
  }

  return null;
}

// French shows 24-hour time, English shows AM / PM
function formatTime(slot: string, locale: string) {
  if (locale === "fr") return slot;

  const [hours, minutes] = slot.split(":").map(Number);
  const hour12 = String(hours % 12 || 12).padStart(2, "0");

  return `${hour12}:${String(minutes).padStart(2, "0")} ${
    hours < 12 ? "AM" : "PM"
  }`;
}

const dateLocale = (locale: string) => (locale === "fr" ? "fr-FR" : "en-US");

const formatDate = (date: Date, locale: string) =>
  date.toLocaleDateString(dateLocale(locale), {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const toDateKey = (date: Date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");

const sectionTitle =
  "text-xs font-bold uppercase tracking-[0.1em] text-slate-400";

/* ---------------- Step 1: Product ---------------- */

function ProductStep({
  selected,
  onSelect,
}: {
  selected: Product | null;
  onSelect: (product: Product) => void;
}) {
  const t = useTranslations("BookDemo");

  return (
    <div>
      <p className={sectionTitle}>{t("discuss")}</p>

      <p className="mt-1 text-sm text-slate-500">
        {t("discussHint")}
      </p>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {products.map((product) => {
          const active = selected?.id === product.id;
          const Icon = product.icon;

          return (
            <button
              key={product.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(product)}
              className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                active
                  ? "border-blue-600 bg-blue-50 shadow-md"
                  : "border-slate-200 hover:border-blue-300"
              }`}
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                  active
                    ? "bg-blue-200 text-blue-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                <Icon aria-hidden className="h-5 w-5" />
              </span>

              <span className="min-w-0 flex-1">
                <span
                  className={`block text-sm font-bold ${
                    active ? "text-blue-900" : "text-slate-700"
                  }`}
                >
                  {t(`products.${product.id}.name`)}
                </span>

                <span className="block text-xs leading-snug text-slate-500">
                  {t(`products.${product.id}.description`)}
                </span>
              </span>

              {active && (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Check aria-hidden className="h-3 w-3" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Step 2: Date and Time ---------------- */

function DateStep({
  date,
  time,
  onDate,
  onTime,
}: {
  date: Date | null;
  time: string;
  onDate: (date: Date) => void;
  onTime: (time: string) => void;
}) {
  const t = useTranslations("BookDemo");
  const locale = useLocale();

  const [month, setMonth] = useState(() => {
    const base = date ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const timesRef = useRef<HTMLDivElement>(null);

  const now = new Date();
  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  const isCurrentMonth =
    year === now.getFullYear() && monthIndex === now.getMonth();

  const blanks = month.getDay();
  const dayCount = new Date(year, monthIndex + 1, 0).getDate();

  // 4 January 2026 is a Sunday, so this lists Sunday to Saturday
  const weekDays = Array.from({ length: 7 }, (_, i) =>
    new Date(2026, 0, 4 + i).toLocaleDateString(dateLocale(locale), {
      weekday: "short",
    })
  );

  const monthName = month.toLocaleDateString(dateLocale(locale), {
    month: "long",
    year: "numeric",
  });

  const pickDate = (day: Date) => {
    onDate(day);

    if (window.matchMedia("(max-width: 639px)").matches) {
      requestAnimationFrame(() =>
        timesRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      );
    }
  };

  const arrow =
    "flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div className="grid gap-5 sm:grid-cols-[1.15fr_1fr] sm:gap-0">
      {/* Calendar */}
      <div className="sm:border-r sm:border-slate-100 sm:pr-5">
        <p className={sectionTitle}>{t("selectDate")}</p>

        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            aria-label={t("previousMonth")}
            disabled={isCurrentMonth}
            onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}
            className={arrow}
          >
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>

          <p
            aria-live="polite"
            className="text-sm font-bold uppercase text-violet-700"
          >
            {monthName}
          </p>

          <button
            type="button"
            aria-label={t("nextMonth")}
            onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
            className={arrow}
          >
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-2 grid grid-cols-7 place-items-center gap-y-1">
          {weekDays.map((day) => (
            <span
              key={day}
              className="py-1 text-[10px] font-bold uppercase text-slate-400"
            >
              {day}
            </span>
          ))}

          {Array.from({ length: blanks }, (_, i) => (
            <span key={`blank-${i}`} />
          ))}

          {Array.from({ length: dayCount }, (_, i) => {
            const day = new Date(year, monthIndex, i + 1);

            const active =
              date !== null && toDateKey(date) === toDateKey(day);

            return (
              <button
                key={i}
                type="button"
                aria-label={formatDate(day, locale)}
                aria-pressed={active}
                disabled={!isDateOpen(day)}
                onClick={() => pickDate(day)}
                className={`h-9 w-9 rounded-md text-sm transition ${
                  active
                    ? "bg-blue-600 font-bold text-white shadow-md"
                    : "text-slate-700 hover:bg-blue-50 disabled:text-slate-300 disabled:hover:bg-transparent"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time slots */}
      <div ref={timesRef} className="sm:pl-5">
        <p className={sectionTitle}>{t("selectTime")}</p>

        {!date ? (
          <div className="mt-3 flex h-32 flex-col items-center justify-center gap-2 border border-dashed border-slate-200 bg-slate-50/60 text-sm text-slate-400 sm:h-52">
            <Calendar aria-hidden className="h-5 w-5" />
            {t("selectDateFirst")}
          </div>
        ) : (
          <div className="mt-3 space-y-3 sm:max-h-64 sm:overflow-y-auto sm:pr-1">
            {timeGroups.map(({ label, icon: Icon, color, slots }) => {
              const open = slots.filter((slot) => isSlotOpen(date, slot));

              if (!open.length) return null;

              return (
                <div key={label}>
                  <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-400">
                    <Icon aria-hidden className={`h-3.5 w-3.5 ${color}`} />
                    {t(label)}
                  </p>

                  <div className="mt-1.5 grid grid-cols-3 gap-2 sm:grid-cols-2">
                    {open.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={time === slot}
                        onClick={() => onTime(slot)}
                        className={`border py-2 text-xs font-medium transition ${
                          time === slot
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-slate-200 text-slate-700 hover:border-blue-400"
                        }`}
                      >
                        {formatTime(slot, locale)}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Popup ---------------- */

const emptyDetails = {
  name: "",
  email: "",
  company: "",
  message: "",
};

function BookDemoModal({ onClose }: { onClose: () => void }) {
  const t = useTranslations("BookDemo");
  const locale = useLocale();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pressedBackdrop = useRef(false);

  const [step, setStep] = useState(1);
  const [product, setProduct] = useState<Product | null>(null);

  // Automatically select today's or next available date
  const [date, setDate] = useState<Date | null>(() =>
    getNextAvailableDate()
  );

  const [time, setTime] = useState("");
  const [details, setDetails] = useState(emptyDetails);

  // Store Booking ID received from backend
  const [bookingId, setBookingId] = useState("");

  const [status, setStatus] = useState<
    "idle" | "sending" | "error" | "done"
  >("idle");

  const done = status === "done";

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) dialog.showModal();

    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    titleRef.current?.focus();
  }, [step, done]);

  const close = () => dialogRef.current?.close();

  /* ---------------- Backend booking submission ---------------- */

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!product || !date || !time || status === "sending") return;

    setStatus("sending");

    try {
      const bookingData = {
        ...details,
        product: product.name,
        date: toDateKey(date),
        time,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      };

      const response = await fetch(
        "http://localhost:5000/api/book-demo",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(bookingData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Booking request failed");
      }

      // Get the 5-digit Booking ID from backend
      if (!result.booking?.bookingId) {
        throw new Error("Booking saved, but Booking ID was not returned.");
      }

      setBookingId(result.booking.bookingId);

      setStatus("done");
    } catch (error) {
      console.error("Booking submission error:", error);
      setStatus("error");
    }
  };

  const titles = [
    t("titles.product"),
    t("titles.date"),
    t("titles.details"),
  ];

  const HeaderIcon = done
    ? Check
    : [ClipboardList, Calendar, User][step - 1];

  const canContinue =
    step === 1 ? product !== null : date !== null && time !== "";

  const field =
    "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-base text-slate-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 sm:text-sm";

  const primary =
    "h-11 flex-1 rounded-lg bg-blue-600 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300";

  const secondary =
    "h-11 rounded-lg border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-600 hover:bg-slate-50";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="book-demo-title"
      onClose={onClose}
      onPointerDown={(e) =>
        (pressedBackdrop.current = e.target === e.currentTarget)
      }
      onClick={(e) => {
        if (pressedBackdrop.current && e.target === e.currentTarget) {
          close();
        }
      }}
      className="mx-auto mb-0 mt-auto max-h-[92dvh] w-full max-w-full flex-col overflow-hidden rounded-t-2xl bg-white text-left font-normal tracking-normal text-slate-800 shadow-2xl backdrop:bg-slate-900/55 backdrop:backdrop-blur-sm open:flex sm:my-auto sm:max-h-[90dvh] sm:max-w-[600px] sm:rounded-2xl"
    >
      {/* Header */}
      <header className="flex shrink-0 items-center gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-violet-700">
          <HeaderIcon aria-hidden className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1">
          <h2
            id="book-demo-title"
            ref={titleRef}
            tabIndex={-1}
            className="text-lg font-bold leading-tight text-violet-700 outline-none"
          >
            {done ? t("titles.sent") : titles[step - 1]}
          </h2>

          <p className="truncate text-xs uppercase text-slate-500">
            {done ? t("thankYou") : t("stepCount", { step })}
            {product && ` - ${t(`products.${product.id}.name`)}`}
          </p>
        </div>

        <button
          type="button"
          aria-label={t("close")}
          onClick={close}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X aria-hidden className="h-5 w-5" />
        </button>
      </header>

      {/* Body */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
        {done ? (
          <div className="py-6 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Check aria-hidden className="h-7 w-7" strokeWidth={3} />
            </span>

            <p className="mt-4 text-lg font-bold">
              {t("thanks", { name: details.name.trim() })}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              {t("received")}
            </p>

            {/* Booking ID */}
            <div className="mx-auto mt-5 max-w-sm rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {t("bookingId")}
              </p>

              <p className="mt-2 text-3xl font-extrabold tracking-widest text-blue-900">
                {bookingId}
              </p>

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(bookingId);
                }}
                className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
              >
                {t("copyId")}
              </button>

              <p className="mt-3 text-xs text-slate-500">
                {t("saveId")}
              </p>
            </div>

            {/* Booking Details */}
            <div className="mt-5 rounded-lg bg-slate-50 p-3 text-left text-sm">
              <p className="font-semibold text-slate-700">
                {t("detailsTitle")}
              </p>

              <p className="mt-2 text-slate-500">
                {product &&
                  t("product", { value: t(`products.${product.id}.name`) })}
              </p>

              <p className="mt-1 text-slate-500">
                {date && t("date", { value: formatDate(date, locale) })}
              </p>

              <p className="mt-1 text-slate-500">
                {t("time", { value: formatTime(time, locale) })}
              </p>

              <p className="mt-1 text-slate-500">
                {t("email", { value: details.email })}
              </p>
            </div>
          </div>
        ) : step === 1 ? (
          <ProductStep selected={product} onSelect={setProduct} />
        ) : step === 2 ? (
          <DateStep
            date={date}
            time={time}
            onDate={(next) => {
              setDate(next);
              setTime("");
            }}
            onTime={setTime}
          />
        ) : (
          <form
            id="book-demo-form"
            onSubmit={submit}
            className="grid gap-3 sm:grid-cols-2"
          >
            <p className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-900 sm:col-span-2">
              {date &&
                t("dateAtTime", {
                  date: formatDate(date, locale),
                  time: formatTime(time, locale),
                })}
            </p>

            {(
              [
                {
                  key: "name",
                  label: t("fields.name"),
                  type: "text",
                  auto: "name",
                  required: true,
                },
                {
                  key: "email",
                  label: t("fields.email"),
                  type: "email",
                  auto: "email",
                  required: true,
                },
                {
                  key: "company",
                  label: t("fields.company"),
                  type: "text",
                  auto: "organization",
                  required: false,
                },
              ] as const
            ).map((input) => (
              <label
                key={input.key}
                className={`text-sm font-semibold text-slate-600 ${
                  input.key === "company" ? "sm:col-span-2" : ""
                }`}
              >
                {input.label}

                <input
                  type={input.type}
                  autoComplete={input.auto}
                  required={input.required}
                  pattern={
                    input.key === "name" ? ".*\\S.*" : undefined
                  }
                  maxLength={120}
                  value={details[input.key]}
                  onChange={(e) =>
                    setDetails({
                      ...details,
                      [input.key]: e.target.value,
                    })
                  }
                  className={field}
                />
              </label>
            ))}

            <label className="text-sm font-semibold text-slate-600 sm:col-span-2">
              {t("fields.message")}

              <textarea
                rows={3}
                maxLength={1000}
                value={details.message}
                onChange={(e) =>
                  setDetails({
                    ...details,
                    message: e.target.value,
                  })
                }
                className={`${field} resize-none`}
              />
            </label>

            {status === "error" && (
              <p
                role="alert"
                className="text-sm text-red-600 sm:col-span-2"
              >
                {t("error")}
              </p>
            )}
          </form>
        )}
      </div>

      {/* Footer */}
      <footer className="flex shrink-0 gap-3 border-t border-slate-100 bg-slate-50 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-5">
        {done ? (
          <button
            key="done"
            type="button"
            onClick={close}
            className={primary}
          >
            {t("done")}
          </button>
        ) : (
          <>
            <button
              type="button"
              disabled={status === "sending"}
              onClick={step === 1 ? close : () => setStep(step - 1)}
              className={secondary}
            >
              {step === 1 ? t("cancel") : t("back")}
            </button>

            {step < 3 ? (
              <button
                key="next"
                type="button"
                disabled={!canContinue}
                onClick={() => setStep(step + 1)}
                className={primary}
              >
                {step === 1 ? t("next") : t("continue")}
              </button>
            ) : (
              <button
                key="submit"
                type="submit"
                form="book-demo-form"
                disabled={status === "sending"}
                className={primary}
              >
                {status === "sending" ? t("sending") : t("confirm")}
              </button>
            )}
          </>
        )}
      </footer>
    </dialog>
  );
}

/* ---------------- Button that opens the popup ---------------- */

export default function BookDemoButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={`cursor-pointer ${className ?? ""}`}
      >
        {children}
      </button>

      {open && <BookDemoModal onClose={() => setOpen(false)} />}
    </>
  );
}