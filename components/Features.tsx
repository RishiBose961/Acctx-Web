"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import {
  BarChart3Icon,
  BellIcon,
  CheckIcon,
  DatabaseIcon,
  HardDriveIcon,
  LockIcon,
  RefreshCwIcon,
  ShieldIcon,
  SparklesIcon,
  IconProps,
} from "./icons";

interface FeatureItem {
  icon: (props: IconProps) => React.JSX.Element;
  title: string;
  desc: string;
  tag: string;
  colSpan: string;
  previewType: "pdf" | "multibank" | "bills" | "heatmap" | "vault" | "portable";
}

const features: FeatureItem[] = [
  {
    icon: SparklesIcon,
    title: "Hardened in-memory PDF extractor",
    desc: "Import bank and credit card statements directly. Acctx parses tables strictly in memory, verifies balances with exact integer math, flags discrepancies, and lets you undo any batch in one click.",
    tag: "Zero Disk Leak",
    colSpan: "lg:col-span-7",
    previewType: "pdf",
  },
  {
    icon: HardDriveIcon,
    title: "Multi-bank account isolation",
    desc: "Separate encrypted ledgers for every bank account, instant header switching, and inter-bank transfers that stay excluded from expense totals.",
    tag: "Multi-Bank",
    colSpan: "lg:col-span-5",
    previewType: "multibank",
  },
  {
    icon: RefreshCwIcon,
    title: "Bills repeat. Busywork doesn't.",
    desc: "Set weekly, monthly, quarterly, or yearly cycles once with custom reminder sliders, priority alerts, and native desktop notifications.",
    tag: "Less To Remember",
    colSpan: "lg:col-span-5",
    previewType: "bills",
  },
  {
    icon: BarChart3Icon,
    title: "Classic & Advanced modes with 365-day heatmap",
    desc: "Switch views without losing data. Track category budget burn velocity, spending pace forecasts, anomaly alerts, and daily intensity across the full year.",
    tag: "Know What Adds Up",
    colSpan: "lg:col-span-7",
    previewType: "heatmap",
  },
  {
    icon: LockIcon,
    title: "6-digit PIN & fail-closed storage",
    desc: "Anti-brute-force cooldown lockouts, public-space balance masking, atomic writes, and tamper-safe recovery backups keep your vault intact.",
    tag: "You Hold The PIN",
    colSpan: "lg:col-span-6",
    previewType: "vault",
  },
  {
    icon: DatabaseIcon,
    title: "Move computers. Keep your vault.",
    desc: "Export clean CSV reports, formatted PDF summaries, or encrypted portable vault backups to restore on another machine with zero lock-in.",
    tag: "Portable Backup",
    colSpan: "lg:col-span-6",
    previewType: "portable",
  },
];

const HEATMAP_CELLS = [
  1, 0, 2, 1, 3, 0, 1, 2, 4, 1, 0, 2, 1, 0,
  2, 3, 1, 0, 1, 2, 4, 2, 0, 1, 3, 2, 1, 0,
];

function BentoMicroPreview({ type }: { type: FeatureItem["previewType"] }) {
  if (type === "pdf") {
    return (
      <div className="mt-5 rounded-xl border border-[#223349] bg-[#0B131E]/80 p-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          {["Running Balance", "Stated Totals", "Row Count"].map((chk) => (
            <span
              key={chk}
              className="inline-flex items-center gap-1 rounded-md bg-[#6EE7B7]/12 border border-[#6EE7B7]/25 px-2 py-0.5 text-[10px] font-semibold text-[#6EE7B7]"
            >
              <CheckIcon size={10} />
              <span>{chk}</span>
            </span>
          ))}
        </div>
        <span className="font-mono text-[10px] text-[#E09A7E]">Batch Undo Ready</span>
      </div>
    );
  }

  if (type === "multibank") {
    return (
      <div className="mt-5 rounded-xl border border-[#223349] bg-[#0B131E]/80 p-3 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2">
          <span className="rounded bg-[#162436] px-2 py-0.5 font-mono text-[10px] text-[#F3F0EA] border border-[#223349]">
            Primary Bank
          </span>
          <span className="text-[#C8795A] font-mono">→</span>
          <span className="rounded bg-[#162436] px-2 py-0.5 font-mono text-[10px] text-[#F3F0EA] border border-[#223349]">
            Savings
          </span>
        </div>
        <span className="text-[10px] text-[#6EE7B7] font-semibold">Transfer Guarded</span>
      </div>
    );
  }

  if (type === "bills") {
    return (
      <div className="mt-5 rounded-xl border border-[#223349] bg-[#0B131E]/80 p-3 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2">
          <BellIcon size={13} className="text-amber-400" />
          <span className="text-slate-300">Remind 3 days early</span>
        </div>
        <span className="rounded bg-[#C8795A]/15 border border-[#C8795A]/30 px-2 py-0.5 text-[10px] font-mono text-[#E09A7E]">
          Auto-Advance
        </span>
      </div>
    );
  }

  if (type === "heatmap") {
    return (
      <div className="mt-5 rounded-xl border border-[#223349] bg-[#0B131E]/80 p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="grid grid-cols-14 gap-1">
          {HEATMAP_CELLS.map((lvl, idx) => (
            <span
              key={idx}
              className={`h-2.5 w-2.5 rounded-[2px] ${
                lvl === 0
                  ? "bg-[#162436]"
                  : lvl === 1
                  ? "bg-[#C8795A]/35"
                  : lvl === 2
                  ? "bg-[#C8795A]/65"
                  : lvl === 3
                  ? "bg-[#C8795A]"
                  : "bg-[#6EE7B7]"
              }`}
            />
          ))}
        </div>
        <div className="text-right shrink-0">
          <div className="text-[10px] font-semibold text-[#6EE7B7]">12 Zero-Spend Days</div>
          <div className="text-[9px] font-mono text-slate-400">Classic / Advanced</div>
        </div>
      </div>
    );
  }

  return null;
}

function FeatureCard({ item, index }: { item: FeatureItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const Icon = item.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "80px 0px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.32, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos(null)}
      className={`${item.colSpan} group relative rounded-2xl border border-[#223349] bg-[#121E2D]/75 p-7 transition-shadow duration-300 hover:shadow-2xl hover:shadow-[#C8795A]/10 overflow-hidden flex flex-col justify-between`}
    >
      {/* Mouse spotlight radial gradient */}
      {mousePos && (
        <>
          <div
            className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
            style={{
              background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(200, 121, 90, 0.16), transparent 80%)`,
            }}
          />
          <div
            className="pointer-events-none absolute -inset-px rounded-2xl border border-[#C8795A]/50 transition-opacity duration-300"
            style={{
              maskImage: `radial-gradient(200px circle at ${mousePos.x}px ${mousePos.y}px, black 30%, transparent 80%)`,
              WebkitMaskImage: `radial-gradient(200px circle at ${mousePos.x}px ${mousePos.y}px, black 30%, transparent 80%)`,
            }}
          />
        </>
      )}

      {/* Card Content */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8795A]/15 border border-[#C8795A]/30 text-[#E09A7E] transition-transform group-hover:scale-110">
            <Icon size={20} />
          </div>
          <span className="rounded-full bg-[#0B131E]/70 border border-[#223349] px-2.5 py-0.5 text-[10px] font-semibold text-slate-400">
            {item.tag}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#F3F0EA] mb-2 group-hover:text-[#E09A7E] transition-colors">
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-slate-400">
          {item.desc}
        </p>
      </div>

      <div className="relative z-10">
        <BentoMicroPreview type={item.previewType} />
      </div>
    </motion.div>
  );
}

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Unlock locally with your PIN",
    desc: "Every ledger stays locked behind your 6-digit PIN with automated cooldown protection—no cloud login screen.",
    badge: "Local Vault Access",
    metricLabel: "Vault State",
    metricVal: "Unlocked Locally",
    rows: [
      { k: "Primary Checking", v: "$3,360.00" },
      { k: "Business Savings", v: "$15,090.00" },
      { k: "Cloud Requests", v: "0 Sent" },
    ],
  },
  {
    num: "02",
    title: "Drop a PDF or log on your terms",
    desc: "Import statements completely in memory with 3 balance verification checks, or log expenses and recurring bills yourself.",
    badge: "In-Memory Parser",
    metricLabel: "Verification",
    metricVal: "3/3 Checks Passed",
    rows: [
      { k: "Balance Math", v: "Exact Match (0.00)" },
      { k: "Disk Writes", v: "0 Raw PDF Bytes" },
      { k: "Batch Rollback", v: "Available" },
    ],
  },
  {
    num: "03",
    title: "Forecast burn & recover via AcctxM",
    desc: "Review your 365-day spending heatmap and smart insights—and keep AcctxM paired offline in case you ever forget your PIN.",
    badge: "Offline Control",
    metricLabel: "AcctxM Recovery",
    metricVal: "QR Paired Ready",
    rows: [
      { k: "Monthly Pace", v: "+54.2% Saved" },
      { k: "Zero-Spend Streak", v: "12 Days" },
      { k: "Offline Recovery", v: "Active on Android" },
    ],
  },
];

export function Features() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = WORKFLOW_STEPS[activeStep];

  return (
    <section id="features" className="relative py-20 sm:py-28 border-t border-[#223349] bg-[#0E1724]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-3.5 py-1 text-xs font-semibold text-[#E09A7E] mb-4">
            <ShieldIcon size={13} />
            <span>Less To Remember</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-5xl">
            Every detail built to stay yours.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Multi-bank accounting, verified PDF imports, recurring bills, and 365-day spending clarity—without handing over your bank credentials.
          </p>
        </div>

        {/* MoneyMatter-Inspired Asymmetric Bento Grid (7/5, 5/7, 6/6) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {features.map((item, idx) => (
            <FeatureCard key={idx} item={item} index={idx} />
          ))}
        </div>

        {/* Spendee-Inspired Interactive 3-Step Morphing Showcase */}
        <div className="mt-20 rounded-3xl border border-[#223349] bg-[#0B131E] p-7 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Morphing Visual Card Left */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.num}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-[#223349] bg-gradient-to-br from-[#162436] via-[#121E2D] to-[#0E1724] p-6 shadow-xl relative overflow-hidden"
                >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle 220px at 100% 0%, rgba(200, 121, 90, 0.16), transparent 72%)",
                  }}
                />
                <div className="flex items-center justify-between border-b border-[#223349] pb-4">
                  <span className="font-mono text-xs font-bold text-[#E09A7E]">
                    STEP {currentStep.num} / 03
                  </span>
                  <span className="rounded-full bg-[#6EE7B7]/12 border border-[#6EE7B7]/30 px-2.5 py-0.5 text-[10px] font-semibold text-[#6EE7B7]">
                    {currentStep.badge}
                  </span>
                </div>

                <div className="mt-5">
                  <div className="text-xs text-slate-400">{currentStep.metricLabel}</div>
                  <div className="mt-1 text-2xl font-extrabold text-[#F3F0EA]">
                    {currentStep.metricVal}
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  {currentStep.rows.map((row, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-xl border border-[#223349] bg-[#0B131E]/75 px-3.5 py-2.5 text-xs"
                    >
                      <span className="text-slate-400">{row.k}</span>
                      <span className="font-mono font-semibold text-[#F3F0EA]">{row.v}</span>
                    </div>
                  ))}
                </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Vertical Rail Right */}
            <div className="lg:col-span-6 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E09A7E] mb-4">
                How Acctx Fits Your Routine
              </div>
              {WORKFLOW_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left rounded-2xl border p-4 transition-transform active:scale-[0.99] flex gap-4 items-start ${
                      isActive
                        ? "border-[#C8795A]/50 bg-[#121E2D] shadow-lg"
                        : "border-[#223349] bg-[#0E1724] hover:border-[#2F4562] hover:bg-[#111C2B]"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                        isActive
                          ? "bg-[#C8795A] text-[#0B131E]"
                          : "bg-[#162436] text-slate-300 border border-[#223349]"
                      }`}
                    >
                      {step.num}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#F3F0EA]">
                        {step.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          isActive ? "text-slate-300" : "text-slate-400"
                        }`}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
