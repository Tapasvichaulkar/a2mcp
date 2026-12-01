"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { useLocale, useTranslations } from "next-intl";

const QUICK_PROMPT_KEYS = [
  "summary",
  "coldEmail",
  "securityTickets",
  "turnOffMic",
] as const;

type NoticeKey = "" | "microphoneOff" | "voiceNotSupported";

// Minimal typing for the browser Web Speech API
type SpeechRec = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

const GRADIENT = "bg-[linear-gradient(90deg,#7c3aed,#06b6d4)] bg-clip-text text-transparent";

export default function Sandbox() {
  const t = useTranslations("Sandbox");
  const locale = useLocale();

  const { messages, sendMessage, status, error } = useChat();
  const loading = status === "submitted" || status === "streaming";
  const [input, setInput] = useState("");
  const [notice, setNotice] = useState<NoticeKey>("");
  const [listening, setListening] = useState(false);
  const recRef = useRef<SpeechRec | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll only the chat box (not the whole page), and skip the first load.
  useEffect(() => {
    if (messages.length === 0 && !loading && !notice && !error) return;
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading, notice, error]);

  const stopMic = useCallback(() => {
    recRef.current?.stop();
    setListening(false);
  }, []);

  const send = useCallback(
    (text: string) => {
      const message = text.trim();
      if (!message || loading) return;

      // Works in English and French
      if (/turn off microphone|désactiver le microphone/i.test(message)) {
        stopMic();
        setNotice("microphoneOff");
        return;
      }

      setNotice("");
      setInput("");
      sendMessage({ text: message });
    },
    [loading, sendMessage, stopMic]
  );

  // Keep the latest `send` in a ref so the speech callback never uses a stale one.
  const sendRef = useRef(send);
  useEffect(() => {
    sendRef.current = send;
  }, [send]);

  const toggleMic = () => {
    if (listening) return stopMic();
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRec;
      webkitSpeechRecognition?: new () => SpeechRec;
    };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) {
      setNotice("voiceNotSupported");
      return;
    }
    const rec = new Ctor();
    rec.lang = locale === "fr" ? "fr-FR" : "en-IN";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => sendRef.current(e.results[0][0].transcript);
    rec.onend = () => setListening(false);
    recRef.current = rec;
    rec.start();
    setListening(true);
  };

  return (
    <section className="bg-white px-6 py-10">
      <div className="mx-auto max-w-6xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-500 px-4 py-1.5 text-sm font-medium tracking-wide text-violet-700">
          <span className="h-2 w-2 rounded-full bg-violet-600" /> {t("liveSandbox")}
        </span>

        <h2 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-slate-900 md:text-7xl">
          {t("titleStart")} <span className={GRADIENT}>{t("titleHighlight1")}</span>
          <br />
          {t("titleMiddle")} <span className={GRADIENT}>{t("titleHighlight2")}</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-slate-500">
          {t("description")}
        </p>

        <div className="mt-14 grid items-center gap-10 text-left lg:grid-cols-2">
          {/* Chat card */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-[660px] overflow-hidden rounded-[28px] border border-slate-200/70 bg-white shadow-[0_20px_60px_-20px_rgba(79,70,229,0.25)]">
              <div className="flex items-center gap-3 bg-slate-50 px-8 py-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 5h16v11H9l-5 4V5z" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{t("assistantName")}</p>
                  <p className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span className="h-2 w-2 rounded-full bg-green-500" /> {t("live")}
                  </p>
                </div>
              </div>

              {/* Scroll container: only this box scrolls, not the page */}
              <div
                ref={scrollRef}
                className="max-h-[320px] min-h-[110px] space-y-3 overflow-y-auto px-8 pt-6"
              >
                <Bubble role="bot" text={t("greeting")} />
                {messages.map((m) => {
                  const text = m.parts
                    .map((part) => (part.type === "text" ? part.text : ""))
                    .join("");
                  return text ? <Bubble key={m.id} role={m.role === "user" ? "user" : "bot"} text={text} /> : null;
                })}
                {notice && <Bubble role="bot" text={t(notice)} />}
                {error && <Bubble role="bot" text={`${t("errorPrefix")} ${error.message}`} />}
                {status === "submitted" && <p className="px-2 text-sm text-slate-400">{t("thinking")}</p>}
              </div>

              <div className="px-8 pt-6">
                <p className="mb-3 text-sm font-semibold text-slate-900">
                  {listening ? t("listening") : t("voiceAssistantActive")}
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {QUICK_PROMPT_KEYS.map((key) => {
                    const label = t(`quickPrompts.${key}`);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => send(label)}
                        className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 text-left text-sm text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-indigo-500"
                      >
                        <MicIcon className="h-4 w-4 text-blue-500" />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="flex items-center gap-3 p-8"
              >
                <div className="flex h-6 items-end gap-0.5" aria-hidden>
                  {[3, 5, 4, 3].map((h, i) => (
                    <span
                      key={i}
                      className={`w-1 rounded-full bg-blue-500 ${listening ? "animate-pulse" : ""}`}
                      style={{ height: `${h * 3}px`, animationDelay: `${i * 120}ms` }}
                    />
                  ))}
                </div>
                <div className="flex flex-1 items-center gap-3 rounded-full border border-slate-200 bg-white p-1.5 shadow-sm">
                  <button
                    type="button"
                    onClick={toggleMic}
                    aria-label={listening ? t("turnOffMicrophone") : t("turnOnMicrophone")}
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition ${
                      listening ? "bg-red-500" : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    <MicIcon className="h-5 w-5" />
                  </button>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={t("inputPlaceholder")}
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    disabled={loading || input.trim().length < 2}
                    aria-label={t("send")}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-300 text-white transition enabled:bg-indigo-600 disabled:cursor-not-allowed"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Robot video */}
          <video
            className="mx-auto w-full max-w-[460px] object-contain"
            src="/robo.mp4"
            autoPlay
            loop
            muted
            playsInline
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}

function Bubble({ role, text }: { role: "bot" | "user"; text: string }) {
  return (
    <div className={role === "user" ? "flex justify-end" : "flex justify-start"}>
      <p
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-5 py-3.5 text-[15px] leading-relaxed ${
          role === "user" ? "bg-indigo-600 text-white" : "border border-slate-100 bg-slate-50 text-slate-600"
        }`}
      >
        {text}
      </p>
    </div>
  );
}

function MicIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0014 0M12 18v3" />
    </svg>
  );
}