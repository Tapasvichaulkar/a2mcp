"use client";

import { useEffect, useRef } from "react";
import { Urbanist } from "next/font/google";
import { Bot, MessageSquare, Plug, Users, Zap, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import BookDemoButton from "./bookdemo";


const urbanist = Urbanist({ subsets: ["latin"] });

/* ---------------- Floating cards around the globe ---------------- */

type Agent = {
  // "id" finds the text in the "Hero.agents" section of the JSON files
  id: "customerSupport" | "workspace" | "connectedTools" | "aiAgent" | "workflow";
  icon: LucideIcon;
  color: string;
  /** Position inside the visual, plus a relative card size */
  position: string;
  delay: string;
};

const SIZE = "text-[length:clamp(0.6875rem,1.95cqw,1.0625rem)]";

const agents: Agent[] = [
  {
    id: "customerSupport",
    icon: MessageSquare,
    color: "text-violet-700",
    position: `left-[2%] top-[19%] ${SIZE}`,
    delay: "0s",
  },
  {
    id: "workspace",
    icon: Users,
    color: "text-teal-600",
    position: "right-[3%] top-[6%] text-[length:clamp(0.6875rem,2.15cqw,1.1875rem)]",
    delay: "-1.2s",
  },
  {
    id: "connectedTools",
    icon: Plug,
    color: "text-amber-500",
    position: "right-0 top-[55%] text-[length:clamp(0.6875rem,1.7cqw,0.9375rem)]",
    delay: "-2.4s",
  },
  {
    id: "aiAgent",
    icon: Bot,
    color: "text-indigo-500",
    position: `left-[2%] top-[69%] ${SIZE}`,
    delay: "-3.6s",
  },
  {
    id: "workflow",
    icon: Zap,
    color: "text-red-500",
    position: `right-[5%] top-[86%] ${SIZE}`,
    delay: "-4.8s",
  },
];

/* ---------------- Animated globe ---------------- */

type Vec3 = [number, number, number];

const FREQUENCY = 5; // subdivisions per icosahedron edge: higher = denser mesh
const SPEED = 0.00008; // radians per millisecond
const TILT = 0.35;

/** Builds a geodesic sphere by subdividing every face of an icosahedron. */
function buildSphere(freq: number) {
  const t = (1 + Math.sqrt(5)) / 2;
  const base: Vec3[] = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  const faces: Vec3[] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const points: Vec3[] = [];
  const lookup = new Map<string, number>();
  const edges = new Map<string, [number, number]>();

  const addPoint = ([x, y, z]: Vec3) => {
    const len = Math.hypot(x, y, z);
    const p: Vec3 = [x / len, y / len, z / len];
    const key = p.map((v) => v.toFixed(4)).join(",");
    let index = lookup.get(key);
    if (index === undefined) {
      index = points.push(p) - 1;
      lookup.set(key, index);
    }
    return index;
  };

  const addEdge = (a: number, b: number) =>
    edges.set(a < b ? `${a}-${b}` : `${b}-${a}`, [a, b]);

  for (const [ia, ib, ic] of faces) {
    const a = base[ia], b = base[ib], c = base[ic];
    const grid: number[][] = [];

    for (let i = 0; i <= freq; i++) {
      grid[i] = [];
      for (let j = 0; j <= i; j++) {
        const wa = (freq - i) / freq;
        const wb = (i - j) / freq;
        const wc = j / freq;
        grid[i][j] = addPoint([0, 1, 2].map(
          (k) => a[k] * wa + b[k] * wb + c[k] * wc,
        ) as Vec3);
      }
    }

    for (let i = 0; i < freq; i++) {
      for (let j = 0; j <= i; j++) {
        const top = grid[i][j], left = grid[i + 1][j], right = grid[i + 1][j + 1];
        addEdge(top, left);
        addEdge(left, right);
        addEdge(right, top);
      }
    }
  }

  return { points, edges: Array.from(edges.values()) };
}

/** Vertical gradient: cyan (top) -> blue (middle) -> violet (bottom). */
function colorAt(t: number) {
  const stops: Vec3[] = [[6, 182, 212], [68, 112, 224], [124, 58, 237]];
  const scaled = Math.min(Math.max(t, 0), 1) * (stops.length - 1);
  const i = Math.min(Math.floor(scaled), stops.length - 2);
  const f = scaled - i;
  const [r, g, b] = [0, 1, 2].map((k) =>
    Math.round(stops[i][k] + (stops[i + 1][k] - stops[i][k]) * f),
  );
  return `rgb(${r},${g},${b})`;
}


function Globe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", {
      alpha: true,
      desynchronized: true,
    });

    if (!canvas || !ctx) return;

    const { points, edges } = buildSphere(FREQUENCY);

    // Precalculate the gradient palette once.
    const palette = Array.from({ length: 24 }, (_, i) =>
      colorAt(i / 23)
    );

    // Precalculate point colors instead of calculating them per frame.
    const pointColors = points.map(([, y]) => {
      const index = Math.max(
        0,
        Math.min(23, Math.round(((1 - y) / 2) * 23))
      );
      return palette[index];
    });

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let size = 0;
    let angle = 0.4;
    let frame = 0;
    let last = 0;
    let visible = true;
    let pageVisible = !document.hidden;

    const draw = () => {
      if (!size) return;

      ctx.clearRect(0, 0, size, size);

      const center = size / 2;
      const radius = size * 0.48;
      const unit = size / 420;

      const sinY = Math.sin(angle);
      const cosY = Math.cos(angle);
      const sinX = Math.sin(TILT);
      const cosX = Math.cos(TILT);

      const projected = points.map(([x, y, z], index) => {
        const x1 = x * cosY + z * sinY;
        const z1 = z * cosY - x * sinY;

        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;

        return {
          x: center + x1 * radius,
          y: center - y2 * radius,
          depth: (z2 + 1) / 2,
          color: pointColors[index],
        };
      });

      ctx.lineWidth = Math.max(0.5, 0.8 * unit);

      for (const [a, b] of edges) {
        const p = projected[a];
        const q = projected[b];

        ctx.globalAlpha =
          0.1 + ((p.depth + q.depth) / 2) * 0.32;

        ctx.strokeStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }

      for (const p of projected) {
        const front = p.depth > 0.5;

        ctx.globalAlpha = front
          ? 0.45 + p.depth * 0.5
          : 0.18;

        ctx.fillStyle = p.color;
        ctx.beginPath();

        ctx.arc(
          p.x,
          p.y,
          (front ? 1 + p.depth * 3 : 1.3) * unit,
          0,
          Math.PI * 2
        );

        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    // Limit animation to approximately 30 FPS.
    const tick = (now: number) => {
      if (last && now - last < 33) {
        frame = requestAnimationFrame(tick);
        return;
      }

      if (last) {
        angle += (now - last) * SPEED;
      }

      last = now;
      draw();

      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;

      if (
        visible &&
        pageVisible &&
        !reducedMotion.matches
      ) {
        frame = requestAnimationFrame(tick);
      } else {
        draw();
      }
    };

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      size = canvas.clientWidth;

      if (!size) return;

      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      draw();
    });

    resize.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    intersection.observe(canvas);

    const handleVisibility = () => {
      pageVisible = !document.hidden;
      sync();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", sync);

    sync();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
    />
  );
}


/* ---------------- Globe, rings and cards ---------------- */

/* Decorative dots, in the SVG's 770 x 600 coordinate space: [x, y, radius, opacity] */
const particles: [number, number, number, number][] = [
  [215, 17, 3, 0.25], [430, 16, 3, 0.5], [363, 44, 3.5, 0.55], [366, 49, 3.5, 0.45],
  [349, 59, 3, 0.2], [402, 74, 3, 0.2], [446, 71, 3.5, 0.5], [453, 84, 3.5, 0.5],
  [306, 110, 3.5, 0.5], [362, 104, 3.5, 0.55], [334, 122, 3.5, 0.55], [440, 120, 3, 0.2],
  [165, 182, 3.5, 0.55], [107, 179, 3, 0.25], [276, 161, 3.5, 0.45], [142, 228, 3.5, 0.5],
  [652, 203, 3, 0.3], [173, 355, 3.5, 0.45], [174, 432, 3.5, 0.35], [174, 490, 3.5, 0.45],
  [557, 408, 3.5, 0.55], [636, 436, 3.5, 0.4], [640, 457, 3.5, 0.4], [168, 74, 3, 0.15],
];

function HeroVisual() {
  const t = useTranslations("Hero");

  return (
    <div className="relative mx-auto w-full max-w-[600px] self-center [container-type:inline-size] lg:max-w-[770px]">
      <div className="relative aspect-square w-full sm:aspect-[770/600]">
        {/* Orbit rings and particles */}
        <svg
          aria-hidden
          viewBox="0 0 770 600"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <g fill="none" stroke="#7c83d6">
            <circle cx="362" cy="325" r="268" strokeOpacity="0.2" />
            <circle cx="362" cy="325" r="314" strokeOpacity="0.28" />
          </g>
          <g fill="#a855f7">
            {particles.map(([cx, cy, r, opacity]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fillOpacity={opacity} />
            ))}
          </g>
        </svg>

        {/* Globe */}
        <div className="absolute left-[47%] top-[54%] aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 sm:w-[54%]">
          <div
            aria-hidden
            className="absolute -inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgba(100,105,170,0.28),rgba(140,140,220,0.12)_65%,transparent)]"
          />
          <Globe className="relative h-full w-full" />
        </div>

        {/* Floating cards */}
        <ul aria-label={t("availableAgents")}>
          {agents.map(({ id, icon: Icon, color, position, delay }) => (
            <li key={id} className={`absolute -translate-y-1/2 ${position}`}>
              <div
                style={{ animationDelay: delay }}
                className="flex items-center gap-[0.75em] whitespace-nowrap rounded-[0.95em] border border-white bg-white/75 px-[1.1em] py-[0.7em] font-semibold text-slate-900 shadow-[0_10px_30px_-8px_rgba(30,41,90,0.18)] backdrop-blur-md motion-safe:[animation:hero-float_6s_ease-in-out_infinite]"
              >
                <Icon aria-hidden className={`size-[1.2em] shrink-0 ${color}`} />
                {t(`agents.${id}`)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- Hero section ---------------- */

const gradientText =
  "bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      className={`${urbanist.className} relative isolate overflow-hidden bg-gradient-to-r from-[#eef0fa] via-[#f8f9fc] to-[#f0f2fc]`}
    >
      <style>{`@keyframes hero-float { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-8px) } }`}</style>

      {/* Soft background glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[20%] top-[15%] h-[75%] w-[55%] bg-[radial-gradient(closest-side,rgba(165,168,230,0.28),transparent)]" />
        <div className="absolute -bottom-[20%] -right-[10%] h-[80%] w-[65%] bg-[radial-gradient(closest-side,rgba(150,150,255,0.30),transparent)]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
        {/* Text */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-violet-500/70 bg-white/50 py-1.5 pl-3.5 pr-4 text-[0.6875rem] font-semibold tracking-[0.08em] text-violet-600 sm:text-sm">
            <span
              aria-hidden
              className="h-2 w-2 shrink-0 rounded-full bg-violet-600 ring-4 ring-violet-200/70"
            />
            {t("platform")}
          </p>

          <h1 className="mt-7 max-w-2xl text-[clamp(2rem,9.4vw,4rem)] font-bold leading-[1.08] tracking-tight text-[#0f172a] lg:text-[clamp(2.75rem,4.4vw,4rem)]">
            {t("title")}{" "}
            <span className={`${gradientText} box-decoration-clone`}>
              {t("highlight")}
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg lg:mt-8 lg:text-xl lg:leading-9">
            {t("description")}
          </p>

        <BookDemoButton
            className="mt-9 inline-flex rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-600/30"
          >
            {t("bookDemo")} →
          </BookDemoButton>
        </div>

        {/* Globe + floating cards */}
        <HeroVisual />
      </div>
    </section>
  );
}