"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
    SparklesIcon
} from "./icons";

interface ScreenshotItem {
  id: string;
  title: string;
  shortLabel: string;
  category: string;
  src: string;
  alt: string;
  description: string;
  highlights: string[];
}

const screenshots: ScreenshotItem[] = [
  {
    id: "pin",
    title: "Master 6-Digit PIN & Lockout Protection",
    shortLabel: "PIN Lock",
    category: "Security",
    src: "https://res.cloudinary.com/nb1pqpkh/image/upload/v1793035676/Acctx_26-10-2026_19_51_10.png",
    alt: "Acctx Desktop Master PIN Lock Screen with Virtual Keypad and Lockout Delay",
    description:
      "When launched, Acctx halts all data access behind a 6-digit cryptographic PIN. Supports on-screen virtual keypad or physical typing, with brute-force cooldown timers to neutralize automated dictionary attacks.",
    highlights: [
      "Local PIN-derived vault access",
      "Automated lockout cooldown timers",
      "Anti-shoulder surfing design",
    ],
  },
  {
    id: "dashboard",
    title: "Real-Time Financial Dashboard & Net Cash Flow",
    shortLabel: "Dashboard",
    category: "Overview",
    src: "https://res.cloudinary.com/nb1pqpkh/image/upload/v1793035677/Acctx_26-10-2026_19_51_24.png",
    alt: "Acctx Desktop Financial Health Dashboard showing net cash flow, income, expenses, and pending dues",
    description:
      "An immediate, high-level summary of your financial status as soon as you unlock the app. Features privacy masking (eye toggle) to instantly conceal sensitive numbers when working in public.",
    highlights: [
      "Instant net cash flow calculation",
      "One-click privacy masking eye toggle",
      "Quick-pay pending bill widget",
    ],
  },
  {
    id: "bills",
    title: "Smart Recurring Bills & Next Cycle Auto-Advance",
    shortLabel: "Recurring Bills",
    category: "Automation",
    src: "https://res.cloudinary.com/nb1pqpkh/image/upload/v1793035677/Acctx_26-10-2026_19_52_18.png",
    alt: "Acctx Desktop Smart Recurring Bills Schedule with automatic due date advancement",
    description:
      "Configure repeating utilities, rent, subscriptions, or credit card bills across weekly, monthly, quarterly, or annual cadences. Marking a bill as settled advances the next due date automatically without duplicate entries.",
    highlights: [
      "Weekly, monthly, quarterly, & yearly cycles",
      "Automatic next-due-date advancement",
      "Linked to transaction expense ledger",
    ],
  },
  {
    id: "ledger",
    title: "Encrypted Transaction Ledger & Instant Search",
    shortLabel: "Ledger",
    category: "Transactions",
    src: "https://res.cloudinary.com/nb1pqpkh/image/upload/v1793035678/Acctx_26-10-2026_19_51_31.png",
    alt: "Acctx Desktop Encrypted Transaction Ledger with real-time category filtering and date ranges",
    description:
      "Lightning-fast local transaction bookkeeping with zero network latency. Filter by category, payment method, date range, or keywords with instant client-side query evaluation.",
    highlights: [
      "0ms local query latency",
      "Comprehensive category tags",
      "Inline quick-edit and delete",
    ],
  },
  {
    id: "notifications",
    title: "Urgency Notification Center Drawer",
    shortLabel: "Notifications",
    category: "Alerts",
    src: "https://res.cloudinary.com/nb1pqpkh/image/upload/v1793035678/Acctx_26-10-2026_19_52_28.png",
    alt: "Acctx Desktop Notification Center Drawer with prioritized bill urgency alerts",
    description:
      "Proactive notifications grouped by urgency: Overdue, Due Today, and Due Soon. Paired with native desktop OS notifications so you never incur a late fee or forgotten subscription.",
    highlights: [
      "Three urgency tiers (Overdue / Today / Soon)",
      "Native Windows, macOS, & Linux notifications",
      "Quick-action settle shortcuts",
    ],
  },
  {
    id: "analytics",
    title: "Visual Cash Flow Trends & Savings Efficiency",
    shortLabel: "Analytics",
    category: "Insights",
    src: "https://res.cloudinary.com/nb1pqpkh/image/upload/v1793035677/Acctx_26-10-2026_19_52_05.png",
    alt: "Acctx Desktop Visual Analytics and Charts showing income vs expense ratio and category breakdowns",
    description:
      "Interactive data visualizations rendered completely on your machine. Inspect category distribution pie charts, monthly cash flow bar charts, and net savings trends.",
    highlights: [
      "Interactive category breakdowns",
      "Monthly savings rate trends",
      "100% private local charting",
    ],
  },
];

export function DesktopGallery() {
  const [selectedIdx, setSelectedIdx] = useState(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const current = screenshots[selectedIdx];

  return (
    <section id="gallery" className="relative py-20 sm:py-28 overflow-hidden bg-[#091019]">
      {/* Subtle Ambient Radial Lighting (zero CSS blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 50%, rgba(200, 121, 90, 0.10), transparent 72%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-3.5 py-1 text-xs font-semibold text-[#E09A7E] mb-4">
            <SparklesIcon size={13} />
            <span>Native Desktop UI Captures</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-5xl">
            Inside the Desktop Vault
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Real, unretouched high-resolution captures from the native Acctx binary running locally on Windows, macOS, and Linux.
          </p>
        </div>

        {/* Vertical-Tabbed Layout (MoneyMatter "Plan & Understand" Inspired) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Vertical Selector List */}
          <div className="lg:col-span-4 space-y-2.5">
            {screenshots.map((s, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left rounded-2xl border p-4 transition-transform active:scale-[0.99] ${
                    isSelected
                      ? "border-[#C8795A]/55 bg-[#121E2D] shadow-xl"
                      : "border-[#223349]/70 bg-[#0E1724]/50 hover:border-[#223349] hover:bg-[#121E2D]/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                          isSelected
                            ? "bg-[#C8795A] text-[#0B131E]"
                            : "bg-[#162436] text-slate-300 border border-[#223349]"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span
                        className={`text-sm font-bold ${
                          isSelected ? "text-[#F3F0EA]" : "text-slate-300"
                        }`}
                      >
                        {s.shortLabel}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      {s.category}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 pt-3 border-t border-[#223349] space-y-2">
                          <p className="text-xs leading-relaxed text-slate-400">
                            {s.description}
                          </p>
                          <div className="space-y-1 pt-1">
                            {s.highlights.map((h, i) => (
                              <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#6EE7B7] shrink-0" />
                                <span>{h}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          {/* Right Screenshot Frame Showcase */}
          <div className="lg:col-span-8">
            <figure className="rounded-2xl border border-[#223349] bg-[#121E2D] shadow-2xl overflow-hidden">
              {/* Desktop Titlebar Mockup Header */}
              <div className="flex items-center justify-between border-b border-[#223349] bg-[#0E1724] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="h-3 w-3 rounded-full bg-[#6EE7B7]/80 inline-block" />
                  <span className="ml-3 text-xs font-mono text-slate-400 hidden sm:inline-block">
                    Acctx Desktop — {current.title}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(true)}
                    className="flex items-center gap-1 rounded bg-[#121E2D] px-2.5 py-1 text-[11px] font-medium text-slate-300 border border-[#223349] hover:bg-[#162436] hover:text-[#F3F0EA] transition-colors"
                    title="Expand Fullscreen Capture"
                  >
                    <span>Full Resolution</span>
                    <span className="text-[10px] text-[#E09A7E] font-mono">↗</span>
                  </button>
                </div>
              </div>

              {/* Screenshot Image Container */}
              <div
                className="relative cursor-pointer overflow-hidden bg-black/40 group aspect-16/10 sm:aspect-16/9.5"
                onClick={() => setIsZoomOpen(true)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={current.src}
                      alt={current.alt}
                      fill
                      sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) calc(100vw - 3rem), 820px"
                      className="object-contain object-top transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </motion.div>
                </AnimatePresence>
                {/* Click to expand hover hint */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 backdrop-blur-[2px]">
                  <span className="rounded-xl border border-[#C8795A]/40 bg-[#0B131E]/90 px-4 py-2 text-xs font-semibold text-[#E09A7E] shadow-xl">
                    Click to inspect high-resolution capture ↗
                  </span>
                </div>
              </div>

              {/* Bottom Caption Bar */}
              <figcaption className="border-t border-[#223349] bg-[#0E1724] px-5 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="rounded bg-[#C8795A]/15 px-2 py-0.5 text-[10px] font-bold text-[#E09A7E] border border-[#C8795A]/30 uppercase tracking-wider shrink-0">
                    {current.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#F3F0EA] truncate">
                    {current.title}
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-slate-400 shrink-0 hidden sm:inline">
                  {selectedIdx + 1} / {screenshots.length}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Fullscreen Zoom Modal */}
        <AnimatePresence>
          {isZoomOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
              onClick={() => setIsZoomOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-h-[92vh] max-w-6xl w-full rounded-2xl border border-[#223349] bg-[#0B131E] p-3 shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between pb-3 px-2 border-b border-[#223349] mb-3">
                  <span className="text-xs font-mono font-medium text-slate-300">
                    {current.title} — Native Capture
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(false)}
                    className="rounded-lg bg-[#121E2D] border border-[#223349] px-3 py-1 text-xs font-bold text-[#F3F0EA] hover:bg-[#162436] transition-colors"
                  >
                    Close ✕
                  </button>
                </div>
                <div className="relative aspect-16/10 w-full">
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="1200px"
                    className="object-contain"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
