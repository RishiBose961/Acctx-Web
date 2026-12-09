"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3Icon,
  CheckIcon,
  HardDriveIcon,
  LockIcon,
  RefreshCwIcon,
  ShieldIcon,
  SmartphoneIcon,
  SparklesIcon,
} from "./icons";

interface VaultModule {
  id: string;
  label: string;
  shortTitle: string;
  badge: string;
  summary: string;
  bullets: string[];
  cx: number;
  cy: number;
  pathToCenter: string;
}

const MODULES: VaultModule[] = [
  {
    id: "multibank",
    label: "Multi-Bank Ledgers",
    shortTitle: "Multi-Bank",
    badge: "PHASE 1 • LIVE",
    summary:
      "Manage separate personal and business bank accounts side-by-side without mixing balances or transaction histories.",
    bullets: [
      "Isolated local encrypted storage per bank account",
      "Instant header bank switcher & account management",
      "Inter-bank transfers excluded from expense totals",
    ],
    cx: 130,
    cy: 74,
    pathToCenter: "M 130 74 L 235 128 L 310 155",
  },
  {
    id: "pdf",
    label: "PDF Statement Extractor",
    shortTitle: "PDF Import",
    badge: "IN-MEMORY • LIVE",
    summary:
      "Drop bank or credit card PDF statements directly into Acctx — parsed strictly in memory with zero disk writes.",
    bullets: [
      "2D spatial table extraction with 3 verification checks",
      "Exact integer balance math & amber discrepancy jump",
      "Duplicate flagging & one-click batch import undo",
    ],
    cx: 310,
    cy: 42,
    pathToCenter: "M 310 42 L 310 155",
  },
  {
    id: "budgets",
    label: "Budgets & 365d Heatmap",
    shortTitle: "Budgets & Heatmap",
    badge: "PHASE 2 • LIVE",
    summary:
      "Switch between Classic and Advanced modes anytime to monitor daily burn pace and full-year spending intensity.",
    bullets: [
      "Category monthly limits with burn-velocity forecasts",
      "365-day spending heatmap highlighting zero-spend days",
      "Classic vs. Advanced mode switch without data loss",
    ],
    cx: 490,
    cy: 74,
    pathToCenter: "M 490 74 L 385 128 L 310 155",
  },
  {
    id: "bills",
    label: "Smart Recurring Bills",
    shortTitle: "Recurring Bills",
    badge: "AUTO-CYCLE • LIVE",
    summary:
      "Set recurring obligations once and let Acctx track urgency tiers, advance schedules, and fire native OS reminders.",
    bullets: [
      "Weekly, monthly, quarterly & yearly cycle engine",
      "Custom advance notice slider & urgency drawer",
      "Native desktop notifications even when minimized",
    ],
    cx: 130,
    cy: 236,
    pathToCenter: "M 130 236 L 235 182 L 310 155",
  },
  {
    id: "insights",
    label: "Offline Smart Insights",
    shortTitle: "Smart Insights",
    badge: "ON-DEVICE • LIVE",
    summary:
      "Spot unusual spending spikes, recurring charge shifts, and zero-spend streaks computed 100% locally on your drive.",
    bullets: [
      "Automatic spending outlier & spike detection",
      "Upcoming recurring obligation warnings",
      "Privacy-safe logging with zero external calls",
    ],
    cx: 310,
    cy: 268,
    pathToCenter: "M 310 268 L 310 155",
  },
  {
    id: "acctxm",
    label: "AcctxM PIN Recovery",
    shortTitle: "AcctxM Mobile",
    badge: "ANDROID • LIVE",
    summary:
      "Pair the optional AcctxM Android companion ahead of time via QR code for instant offline PIN recovery without email resets.",
    bullets: [
      "QR or pairing key setup across multiple vaults",
      "Generates time-based recovery codes offline",
      "Zero cloud account or internet connection needed",
    ],
    cx: 490,
    cy: 236,
    pathToCenter: "M 490 236 L 385 182 L 310 155",
  },
];

function ModuleIcon({ id }: { id: string }) {
  switch (id) {
    case "multibank":
      return <HardDriveIcon size={20} />;
    case "pdf":
      return <SparklesIcon size={20} />;
    case "budgets":
      return <BarChart3Icon size={20} />;
    case "bills":
      return <RefreshCwIcon size={20} />;
    case "insights":
      return <ShieldIcon size={20} />;
    case "acctxm":
    default:
      return <SmartphoneIcon size={20} />;
  }
}

export function VaultEcosystemHub() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>("pdf");
  const [autoCycle, setAutoCycle] = useState<boolean>(true);
  const [inView, setInView] = useState<boolean>(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoCycle || !inView) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = MODULES.findIndex((m) => m.id === prev);
        return MODULES[(idx + 1) % MODULES.length].id;
      });
    }, 3800);
    return () => clearInterval(timer);
  }, [autoCycle, inView]);

  const activeModule = MODULES.find((m) => m.id === activeId) ?? MODULES[0];

  const handleSelect = (id: string) => {
    setAutoCycle(false);
    setActiveId(id);
  };

  return (
    <section ref={sectionRef} className="relative border-t border-[#223349] bg-[#0E1724] py-20 sm:py-28 overflow-hidden">
      {/* Subtle dot-matrix surface */}
      <div className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-40" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-3.5 py-1 text-xs font-semibold text-[#E09A7E] mb-4">
            <LockIcon size={13} />
            <span>Modular Local Ecosystem</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-5xl">
            Every account, bill &amp; insight under one lock.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            Pick an island or a chip below to explore what Acctx runs locally on your machine — all live in v2.1.4.
          </p>
        </div>

        {/* Diagram + Live Detail Panel Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Isometric Hub-and-Spoke SVG */}
          <div className="lg:col-span-7 rounded-3xl border border-[#223349] bg-[#0B131E]/90 p-4 sm:p-6 shadow-2xl relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,121,90,0.09),transparent_65%)]" />
            <svg
              viewBox="0 0 620 310"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Interactive Acctx encrypted local vault ecosystem"
            >
              {/* Connection Paths with Animated Data Dots */}
              {MODULES.map((m) => {
                const isSelected = m.id === activeId;
                return (
                  <g key={`path-${m.id}`}>
                    <path
                      d={m.pathToCenter}
                      fill="none"
                      stroke={isSelected ? "#C8795A" : "#223349"}
                      strokeWidth={isSelected ? "2" : "1.25"}
                      strokeDasharray="5 5"
                    />
                    {isSelected && inView && (
                      <circle r="3.5" fill="#6EE7B7" className="drop-shadow-[0_0_6px_rgba(110,231,183,0.9)]">
                        <animateMotion
                          dur="1.7s"
                          repeatCount="indefinite"
                          path={m.pathToCenter}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Center Vault Platform */}
              <g>
                {/* Isometric Diamond Base */}
                <polygon
                  points="310,115 390,155 310,195 230,155"
                  fill="#162436"
                  stroke="#C8795A"
                  strokeWidth="1.6"
                />
                <polygon
                  points="230,155 310,195 310,206 230,166"
                  fill="#0E1724"
                  stroke="#C8795A"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                <polygon
                  points="390,155 310,195 310,206 390,166"
                  fill="#091019"
                  stroke="#C8795A"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
                <text
                  x="310"
                  y="149"
                  textAnchor="middle"
                  className="fill-[#F3F0EA] text-[12px] font-bold tracking-wider"
                >
                  ACCTX VAULT
                </text>
                <text
                  x="310"
                  y="164"
                  textAnchor="middle"
                  className="fill-[#6EE7B7] text-[9.5px] font-mono tracking-widest"
                >
                  OFFLINE • ENCRYPTED
                </text>
              </g>

              {/* Surrounding Solid Live Islands */}
              {MODULES.map((m) => {
                const isSelected = m.id === activeId;
                const w = 72;
                const h = 33;
                return (
                  <g
                    key={m.id}
                    onClick={() => handleSelect(m.id)}
                    className="cursor-pointer group"
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={m.label}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelect(m.id);
                      }
                    }}
                  >
                    {/* Active aura */}
                    {isSelected && (
                      <polygon
                        points={`${m.cx},${m.cy - h - 5} ${m.cx + w + 8},${m.cy} ${m.cx},${m.cy + h + 5} ${m.cx - w - 8},${m.cy}`}
                        fill="#C8795A"
                        fillOpacity="0.14"
                        stroke="#C8795A"
                        strokeOpacity="0.45"
                        strokeWidth="1"
                      />
                    )}
                    {/* Island Top Plate */}
                    <polygon
                      points={`${m.cx},${m.cy - h} ${m.cx + w},${m.cy} ${m.cx},${m.cy + h} ${m.cx - w},${m.cy}`}
                      fill={isSelected ? "#1B2C42" : "#121E2D"}
                      stroke={isSelected ? "#C8795A" : "#334A66"}
                      strokeWidth={isSelected ? "1.6" : "1.15"}
                      className="group-hover:stroke-[#D88A6C]"
                    />
                    {/* Island Thickness */}
                    <polygon
                      points={`${m.cx - w},${m.cy} ${m.cx},${m.cy + h} ${m.cx},${m.cy + h + 7} ${m.cx - w},${m.cy + 7}`}
                      fill="#0E1724"
                      stroke={isSelected ? "#C8795A" : "#223349"}
                      strokeOpacity="0.6"
                      strokeWidth="1"
                    />
                    <polygon
                      points={`${m.cx + w},${m.cy} ${m.cx},${m.cy + h} ${m.cx},${m.cy + h + 7} ${m.cx + w},${m.cy + 7}`}
                      fill="#091019"
                      stroke={isSelected ? "#C8795A" : "#223349"}
                      strokeOpacity="0.6"
                      strokeWidth="1"
                    />
                    {/* Label */}
                    <text
                      x={m.cx}
                      y={m.cy + 4}
                      textAnchor="middle"
                      className={`text-[11.5px] font-semibold ${
                        isSelected ? "fill-[#F3F0EA]" : "fill-slate-300 group-hover:fill-[#F3F0EA]"
                      }`}
                    >
                      {m.shortTitle}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right Live Module Inspector Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-[#223349] bg-[#121E2D] p-7 sm:p-8 shadow-2xl"
              >
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8795A]/15 border border-[#C8795A]/30 text-[#E09A7E]">
                  <ModuleIcon id={activeModule.id} />
                </div>
                <span className="rounded-full bg-[#6EE7B7]/12 border border-[#6EE7B7]/30 px-2.5 py-0.5 text-[10px] font-mono font-bold text-[#6EE7B7]">
                  {activeModule.badge}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#F3F0EA]">
                {activeModule.label}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {activeModule.summary}
              </p>

              <div className="mt-6 space-y-3 border-t border-[#223349] pt-5">
                {activeModule.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#6EE7B7]/15 text-[#6EE7B7]">
                      <CheckIcon size={11} />
                    </span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Clickable Horizontal Chip Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {MODULES.map((m) => {
            const isSelected = m.id === activeId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelect(m.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-transform active:scale-95 ${
                  isSelected
                    ? "bg-[#C8795A] text-[#0B131E] shadow-lg shadow-[#C8795A]/20"
                    : "border border-[#223349] bg-[#121E2D]/80 text-slate-300 hover:border-[#C8795A]/45 hover:text-[#F3F0EA]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-[#0B131E]" : "bg-[#6EE7B7]"
                  }`}
                />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
