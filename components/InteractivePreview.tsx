/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
    BellIcon,
    CheckCircle2Icon,
    EyeIcon,
    EyeOffIcon,
    LockIcon,
    SparklesIcon
} from "./icons";

type TabType = "dashboard" | "pin" | "bills" | "notifications" | "analytics";

function useAnimatedCount(targetValue: number, durationMs = 1500, trigger = true) {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    if (!trigger) {
      setCurrentValue(0);
      return;
    }

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrentValue(targetValue);
      return;
    }

    let startTime: number | null = null;
    let animationFrameId: number;

    const easeOutExpo = (t: number): number => {
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    };

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / durationMs, 1);
      const easedProgress = easeOutExpo(progress);

      setCurrentValue(Math.floor(easedProgress * targetValue));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCurrentValue(targetValue);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [targetValue, durationMs, trigger]);

  return currentValue;
}

export function InteractivePreview() {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [isPrivacyMasked, setIsPrivacyMasked] = useState(false);
  const [pinDigits, setPinDigits] = useState<string[]>(["1", "2", "3"]);
  const [pinUnlocked, setPinUnlocked] = useState(false);
  const [paidBills, setPaidBills] = useState<{ [key: string]: boolean }>({
    b1: false,
    b2: false,
    b3: false,
  });

  const sectionRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(3);
  const [pipelineRunKey, setPipelineRunKey] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    setPipelineStep(0);
    const t1 = setTimeout(() => setPipelineStep(1), 650);
    const t2 = setTimeout(() => setPipelineStep(2), 1350);
    const t3 = setTimeout(() => setPipelineStep(3), 2100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isInView, pipelineRunKey]);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const shouldAnimate = isInView && activeTab === "dashboard";

  const animatedBalance = useAnimatedCount(18450, 1600, shouldAnimate);
  const animatedIncome = useAnimatedCount(6200, 1400, shouldAnimate);
  const animatedExpenses = useAnimatedCount(2840, 1500, shouldAnimate);
  const animatedDues = useAnimatedCount(640, 1300, shouldAnimate);

  const handleKeypadPress = (val: string) => {
    if (val === "clear") {
      setPinDigits([]);
      setPinUnlocked(false);
      return;
    }
    if (pinDigits.length < 6) {
      const next = [...pinDigits, val];
      setPinDigits(next);
      if (next.length === 6) {
        setPinUnlocked(true);
      }
    }
  };

  const toggleBillPayment = (id: string) => {
    setPaidBills((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section ref={sectionRef} id="preview" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-3.5 py-1 text-xs font-semibold text-[#E09A7E] mb-4">
            <SparklesIcon size={13} />
            <span>A Clearer Picture</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-5xl">
            Small purchases. Bigger perspective.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Import bank statements in memory or log expenses yourself. Every calculation happens locally on your computer.
          </p>
        </div>

        {/* MoneyMatter-Inspired 3-Column Animated Local Processing Pipeline */}
        <div className="mx-auto max-w-5xl mb-14 rounded-2xl border border-[#223349] bg-[#0E1724]/90 p-5 sm:p-7 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#223349]">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#E09A7E]">
                How It Works • In-Memory Flow
              </div>
              <div className="text-sm sm:text-base font-bold text-[#F3F0EA] mt-0.5">
                From raw bank statement PDF to verified local ledger
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPipelineRunKey((k) => k + 1)}
              className="rounded-lg border border-[#223349] bg-[#121E2D] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-[#C8795A]/50 hover:text-[#F3F0EA] transition-transform active:scale-95"
            >
              ↻ Replay Flow
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Left Column: Local Inputs */}
            <div className="lg:col-span-4 space-y-2.5">
              {[
                { name: "Monthly Statement.pdf", meta: "In-Memory • 0 Bytes on Disk", active: pipelineStep >= 0 },
                { name: "Manual Ledger Entry", meta: "Income / Expense • Instant", active: pipelineStep >= 0 },
                { name: "Recurring Bill Trigger", meta: "Monthly Auto-Cycle", active: pipelineStep >= 1 },
              ].map((src, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs ${
                    src.active
                      ? "border-[#C8795A]/40 bg-[#121E2D]"
                      : "border-[#223349] bg-[#0B131E]"
                  }`}
                >
                  <div>
                    <div className={`font-semibold ${src.active ? "text-[#F3F0EA]" : "text-slate-300"}`}>{src.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{src.meta}</div>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      src.active ? "bg-[#C8795A] animate-pulse" : "bg-slate-600"
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Center Column: Local Processing Engine */}
            <div className="lg:col-span-4 rounded-2xl border border-[#C8795A]/35 bg-[#121E2D] p-4 relative">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#E09A7E] mb-3">
                <span>LOCAL VAULT ENGINE</span>
                <span className="text-[#6EE7B7]">OFFLINE</span>
              </div>
              <div className="space-y-2 text-xs">
                {[
                  { label: "2D spatial table extraction", step: 1 },
                  { label: "Integer balance check (0 variance)", step: 2 },
                  { label: "Categorize & lock to bank vault", step: 3 },
                ].map((item) => {
                  const done = pipelineStep >= item.step;
                  const working = pipelineStep === item.step - 1;
                  return (
                    <div
                      key={item.step}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                        done
                          ? "border-[#6EE7B7]/30 bg-[#0F2426] text-[#6EE7B7]"
                          : working
                          ? "border-[#C8795A]/50 bg-[#23212A] text-[#E09A7E]"
                          : "border-[#223349] bg-[#0B131E] text-slate-300"
                      }`}
                    >
                      <span className="font-medium truncate pr-2">{item.label}</span>
                      <span className="font-mono text-[10px] font-bold shrink-0">
                        {done ? "✓" : working ? "..." : "•"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Settled Output */}
            <div className="lg:col-span-4 space-y-2.5">
              <AnimatePresence mode="wait">
                {pipelineStep < 3 ? (
                  <motion.div
                    key="verifying"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-xl border border-[#223349] bg-[#0B131E]/70 p-4 space-y-2.5"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Verifying local rows...
                    </div>
                    <div className="h-3 w-3/4 rounded bg-[#162436] animate-pulse" />
                    <div className="h-3 w-1/2 rounded bg-[#162436] animate-pulse" />
                    <div className="h-3 w-2/3 rounded bg-[#162436] animate-pulse" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="settled"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-2.5"
                  >
                    <div className="rounded-xl border border-[#6EE7B7]/30 bg-[#6EE7B7]/10 px-3.5 py-2.5 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono text-[#6EE7B7] uppercase">3/3 Checks Passed</div>
                        <div className="text-xs font-bold text-[#F3F0EA]">Ledger Verified &amp; Committed</div>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#6EE7B7]">0.00</span>
                    </div>
                    <div className="rounded-xl border border-[#223349] bg-[#121E2D] px-3.5 py-2.5 flex items-center justify-between text-xs">
                      <span className="text-slate-300">Bank-Scoped Batch Undo</span>
                      <span className="rounded bg-[#C8795A]/15 border border-[#C8795A]/30 px-2 py-0.5 text-[10px] font-semibold text-[#E09A7E]">
                        Ready
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Tab Selectors */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {[
            { id: "dashboard", label: "Financial Dashboard" },
            { id: "pin", label: "Master PIN Lock" },
            { id: "bills", label: "Smart Recurring Bills" },
            { id: "notifications", label: "Notification Drawer" },
            { id: "analytics", label: "Visual Analytics" },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`relative rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors active:scale-95 ${
                  isActive
                    ? "text-[#0B131E]"
                    : "bg-[#121E2D]/70 text-slate-300 border border-[#223349] hover:bg-[#162436] hover:text-[#F3F0EA]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="preview-active-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#C8795A] shadow-lg shadow-[#C8795A]/20"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop App Window Mockup */}
        <div className="mx-auto max-w-5xl rounded-2xl border border-[#223349] bg-[#121E2D] shadow-2xl overflow-hidden">
          {/* Desktop Titlebar */}
          <div className="flex items-center justify-between border-b border-[#223349] bg-[#0E1724] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-[#6EE7B7]/80 inline-block" />
              <span className="ml-3 text-xs font-mono font-medium text-slate-400 hidden sm:inline-block">
                Acctx Desktop — [Encrypted Local Vault Active]
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#6EE7B7] bg-[#6EE7B7]/12 px-2 py-0.5 rounded border border-[#6EE7B7]/30">
                <LockIcon size={11} />
                <span>Local Session</span>
              </span>
            </div>
          </div>

          {/* Interactive Tab 1: Dashboard View */}
          {activeTab === "dashboard" && (
            <div className="p-6 sm:p-8 space-y-6 animate-fadeIn">
              {/* Top Banner with Balance and Privacy Eye Toggle */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-[#223349] bg-gradient-to-r from-[#162436] via-[#121E2D] to-[#0E1724] p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <span>Net Available Cash Flow</span>
                    <button
                      type="button"
                      onClick={() => setIsPrivacyMasked(!isPrivacyMasked)}
                      className="rounded p-1 text-slate-400 transition-colors hover:bg-[#223349]/50 hover:text-[#F3F0EA]"
                      title="Toggle Privacy Blur"
                      aria-label="Toggle sensitive balance visibility"
                    >
                      {isPrivacyMasked ? <EyeOffIcon size={14} className="text-[#E09A7E]" /> : <EyeIcon size={14} />}
                    </button>
                    <span className="text-[10px] text-slate-400">(Click eye to test privacy mask)</span>
                  </div>
                  <div className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#F3F0EA] tracking-tight">
                    {isPrivacyMasked ? (
                      <span className="tracking-widest text-[#E09A7E]">••••••••</span>
                    ) : (
                      `$${animatedBalance.toLocaleString("en-US")}.00`
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-[#6EE7B7]/12 px-3 py-1.5 text-xs font-bold text-[#6EE7B7] border border-[#6EE7B7]/30">
                    +18.4% this month
                  </span>
                </div>
              </div>

              {/* KPI Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#223349] bg-[#0E1724]/80 p-4">
                  <span className="text-xs font-medium text-slate-400">Total Monthly Income</span>
                  <div className="mt-2 text-2xl font-bold text-[#6EE7B7] font-mono">
                    {isPrivacyMasked ? "••••" : `+$${animatedIncome.toLocaleString("en-US")}.00`}
                  </div>
                  <span className="text-[11px] text-slate-400">2 active income sources</span>
                </div>

                <div className="rounded-xl border border-[#223349] bg-[#0E1724]/80 p-4">
                  <span className="text-xs font-medium text-slate-400">Total Expenses</span>
                  <div className="mt-2 text-2xl font-bold text-[#F3F0EA] font-mono">
                    {isPrivacyMasked ? "••••" : `-$${animatedExpenses.toLocaleString("en-US")}.00`}
                  </div>
                  <span className="text-[11px] text-slate-400">Across 14 categories</span>
                </div>

                <div className="rounded-xl border border-[#223349] bg-[#0E1724]/80 p-4">
                  <span className="text-xs font-medium text-slate-400">Active Dues & Bills</span>
                  <div className="mt-2 text-2xl font-bold text-[#E09A7E] font-mono">
                    {isPrivacyMasked ? "••••" : `$${animatedDues.toLocaleString("en-US")}.00`}
                  </div>
                  <span className="text-[11px] text-slate-400">3 bills pending this cycle</span>
                </div>
              </div>

              {/* Split View: Recent Transactions & Quick Pay Bills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Recent Transactions */}
                <div className="rounded-xl border border-[#223349] bg-[#0E1724]/70 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-[#F3F0EA]">Recent Transactions</h3>
                    <span className="text-xs text-slate-400">Last 5 records</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { title: "Monthly Salary Client A", cat: "Income", date: "Today, 10:30 AM", amt: "+$4,500.00", isIncome: true },
                      { title: "Whole Foods Market", cat: "Groceries", date: "Yesterday", amt: "-$84.50", isIncome: false },
                      { title: "DigitalOcean Cloud VPS", cat: "Servers", date: "2 days ago", amt: "-$48.00", isIncome: false },
                    ].map((tx, idx) => (
                      <div key={idx} className="flex items-center justify-between py-2 border-b border-[#223349]/60 last:border-none">
                        <div>
                          <div className="text-xs font-medium text-slate-200">{tx.title}</div>
                          <div className="text-[10px] text-slate-400">{tx.cat} • {tx.date}</div>
                        </div>
                        <div className={`text-xs font-bold ${tx.isIncome ? "text-[#6EE7B7]" : "text-slate-200"}`}>
                          {isPrivacyMasked ? "••••" : tx.amt}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Bills Settlement */}
                <div className="rounded-xl border border-[#223349] bg-[#0E1724]/70 p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-[#F3F0EA]">Pending Obligations</h3>
                    <span className="text-xs text-[#6EE7B7]">Auto-Cycle Ready</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { id: "b1", title: "Internet Fiber 1Gbps", due: "Due Today", amt: "$79.00", cycle: "Monthly" },
                      { id: "b2", title: "Health Insurance Plan", due: "Due in 3d", amt: "$210.00", cycle: "Monthly" },
                      { id: "b3", title: "Domain Renewals (Cloudflare)", due: "Due in 7d", amt: "$32.00", cycle: "Yearly" },
                    ].map((bill) => (
                      <div key={bill.id} className="flex items-center justify-between py-2 border-b border-[#223349]/60 last:border-none">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-slate-200">{bill.title}</span>
                            <span className="rounded bg-[#121E2D] border border-[#223349] px-1.5 py-0.2 text-[9px] text-slate-400">
                              {bill.cycle}
                            </span>
                          </div>
                          <div className="text-[10px] text-amber-400">{bill.due} • {bill.amt}</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleBillPayment(bill.id)}
                          className={`rounded px-2.5 py-1 text-xs font-semibold transition-transform active:scale-95 ${
                            paidBills[bill.id]
                              ? "bg-[#6EE7B7]/15 text-[#6EE7B7] border border-[#6EE7B7]/30"
                              : "bg-[#C8795A] text-[#0B131E] hover:bg-[#D88A6C]"
                          }`}
                        >
                          {paidBills[bill.id] ? "✓ Settled" : "Pay Now"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Interactive Tab 2: Master PIN Screen */}
          {activeTab === "pin" && (
            <div className="p-8 sm:p-12 flex flex-col items-center justify-center animate-fadeIn text-center">
              <div className="h-14 w-14 rounded-2xl bg-[#C8795A]/15 border border-[#C8795A]/30 flex items-center justify-center mb-4">
                <LockIcon size={24} className="text-[#E09A7E]" />
              </div>
              <h3 className="text-xl font-bold text-[#F3F0EA]">Acctx Security Lock</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm">
                Enter your 6-digit Master PIN to decrypt your local encrypted database. Brute-force protected.
              </p>

              {/* 6 Dots Indicator */}
              <div className="flex items-center gap-3 my-6">
                {[0, 1, 2, 3, 4, 5].map((idx) => (
                  <span
                    key={idx}
                    className={`h-4 w-4 rounded-full transition-transform ${
                      idx < pinDigits.length
                        ? "bg-[#C8795A] shadow-md shadow-[#C8795A]/50 scale-110"
                        : "border-2 border-[#223349] bg-transparent"
                    }`}
                  />
                ))}
              </div>

              {pinUnlocked ? (
                <div className="rounded-xl border border-[#6EE7B7]/30 bg-[#6EE7B7]/12 px-4 py-2 text-xs font-semibold text-[#6EE7B7] mb-6 flex items-center gap-2">
                  <CheckCircle2Icon size={16} />
                  <span>Vault Decrypted Successfully! Session active.</span>
                </div>
              ) : (
                <div className="text-[11px] text-slate-400 mb-6">
                  Cooldown protection active • 0 failed attempts
                </div>
              )}

              {/* Interactive Keypad */}
              <div className="grid grid-cols-3 gap-3 w-64 max-w-full">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "OK"].map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      if (key === "clear") handleKeypadPress("clear");
                      else if (key === "OK") {
                        if (pinDigits.length === 6) setPinUnlocked(true);
                      } else handleKeypadPress(key);
                    }}
                    className={`h-12 rounded-xl text-sm font-semibold transition-transform active:scale-95 ${
                      key === "clear"
                        ? "bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20"
                        : key === "OK"
                        ? "bg-[#C8795A] text-[#0B131E] hover:bg-[#D88A6C] font-bold"
                        : "bg-[#0E1724] text-[#F3F0EA] hover:bg-[#162436] border border-[#223349]"
                    }`}
                  >
                    {key === "clear" ? "Reset" : key}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Tab 3: Smart Recurring Bills */}
          {activeTab === "bills" && (
            <div className="p-6 sm:p-8 space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#F3F0EA]">Smart Recurring Cycles</h3>
                  <p className="text-xs text-slate-400">
                    When you settle a bill, Acctx automatically logs payment history and advances the date to the next cycle.
                  </p>
                </div>
                <span className="rounded-lg bg-[#C8795A]/15 border border-[#C8795A]/30 px-3 py-1 text-xs font-semibold text-[#E09A7E]">
                  Real-time Cycle Engine
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#223349] text-slate-400 uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Bill Title</th>
                      <th className="py-3 px-4">Frequency</th>
                      <th className="py-3 px-4">Amount</th>
                      <th className="py-3 px-4">Current Due</th>
                      <th className="py-3 px-4">Next Cycle Preview</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#223349]/60">
                    {[
                      { id: "bill1", name: "Apartment Rent", freq: "Monthly", amt: "$1,450.00", due: "Nov 01, 2026", next: "Dec 01, 2026", urgent: true },
                      { id: "bill2", name: "Adobe Creative Cloud", freq: "Monthly", amt: "$54.99", due: "Nov 05, 2026", next: "Dec 05, 2026", urgent: false },
                      { id: "bill3", name: "Gym Membership", freq: "Quarterly", amt: "$180.00", due: "Nov 15, 2026", next: "Feb 15, 2027", urgent: false },
                      { id: "bill4", name: "Car Insurance (Geico)", freq: "6-Months", amt: "$420.00", due: "Dec 10, 2026", next: "Jun 10, 2027", urgent: false },
                    ].map((row) => (
                      <tr key={row.id} className="hover:bg-[#162436]/50">
                        <td className="py-3.5 px-4 font-semibold text-[#F3F0EA]">{row.name}</td>
                        <td className="py-3.5 px-4">
                          <span className="rounded bg-[#0E1724] border border-[#223349] px-2 py-0.5 text-[10px] text-slate-300">
                            {row.freq}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-[#F3F0EA]">{row.amt}</td>
                        <td className="py-3.5 px-4">
                          <span className={row.urgent ? "text-amber-400 font-semibold" : "text-slate-400"}>
                            {paidBills[row.id] ? "Paid" : row.due}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#6EE7B7] font-mono text-[11px]">{row.next}</td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => toggleBillPayment(row.id)}
                            className={`rounded px-3 py-1 text-xs font-semibold transition-transform active:scale-95 ${
                              paidBills[row.id]
                                ? "bg-[#6EE7B7]/15 text-[#6EE7B7] border border-[#6EE7B7]/30"
                                : "bg-[#C8795A] text-[#0B131E] hover:bg-[#D88A6C]"
                            }`}
                          >
                            {paidBills[row.id] ? "Advanced ✓" : "Settle & Advance"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Interactive Tab 4: Urgency Notification Drawer */}
          {activeTab === "notifications" && (
            <div className="p-6 sm:p-8 space-y-5 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-[#223349] pb-4">
                <div className="flex items-center gap-2">
                  <BellIcon size={18} className="text-[#E09A7E]" />
                  <h3 className="text-base font-bold text-[#F3F0EA]">Notification Urgency Center</h3>
                </div>
                <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-bold text-rose-400 border border-rose-500/30">
                  1 Overdue • 1 Due Today
                </span>
              </div>

              {/* Urgent Tier: Overdue */}
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-400">Overdue Notice</span>
                  </div>
                  <span className="text-xs font-bold text-rose-300">-$45.00</span>
                </div>
                <div className="mt-2 text-sm font-semibold text-[#F3F0EA]">DigitalOcean Web VPS</div>
                <p className="text-xs text-rose-200/70 mt-0.5">Scheduled for 2 days ago. Settle to keep services running.</p>
              </div>

              {/* Warning Tier: Due Today */}
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Due Today</span>
                  <span className="text-xs font-bold text-amber-300">-$79.00</span>
                </div>
                <div className="mt-2 text-sm font-semibold text-[#F3F0EA]">AT&T High-Speed Fiber</div>
                <p className="text-xs text-amber-200/70 mt-0.5">Cycle resets tonight at 11:59 PM.</p>
              </div>

              {/* Info Tier: Due Soon */}
              <div className="rounded-xl border border-[#C8795A]/30 bg-[#C8795A]/12 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E09A7E]">Due In 3 Days</span>
                  <span className="text-xs font-bold text-[#F3F0EA]">-$210.00</span>
                </div>
                <div className="mt-2 text-sm font-semibold text-[#F3F0EA]">Health Insurance Premium</div>
                <p className="text-xs text-slate-300/80 mt-0.5">Recurring monthly obligation.</p>
              </div>
            </div>
          )}

          {/* Interactive Tab 5: Visual Analytics */}
          {activeTab === "analytics" && (
            <div className="p-6 sm:p-8 space-y-6 animate-fadeIn">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#F3F0EA]">Visual Cash Flow Analytics</h3>
                  <p className="text-xs text-slate-400">
                    Live distributions and net flow trajectory powered by offline local aggregation.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#6EE7B7] bg-[#6EE7B7]/12 px-3 py-1 rounded border border-[#6EE7B7]/30">
                  Savings Rate: 54.2%
                </span>
              </div>

              {/* Cash Flow Comparison Bar Simulation */}
              <div className="rounded-xl border border-[#223349] bg-[#0E1724]/70 p-5">
                <div className="text-xs font-semibold text-slate-300 mb-4">Monthly Income vs. Expenses (USD)</div>
                <div className="grid grid-cols-4 gap-4 items-end h-40 pt-4">
                  {[
                    { month: "Jul", income: 80, expense: 45 },
                    { month: "Aug", income: 85, expense: 50 },
                    { month: "Sep", income: 75, expense: 40 },
                    { month: "Oct", income: 95, expense: 42 },
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 h-full justify-end">
                      <div className="flex items-end gap-1.5 w-full justify-center h-28">
                        <div
                          style={{ height: `${item.income}%` }}
                          className="w-4 sm:w-6 rounded-t bg-[#6EE7B7] hover:bg-[#8DF0CA]"
                          title={`Income: ${item.income}%`}
                        />
                        <div
                          style={{ height: `${item.expense}%` }}
                          className="w-4 sm:w-6 rounded-t bg-[#C8795A] hover:bg-[#D88A6C]"
                          title={`Expenses: ${item.expense}%`}
                        />
                      </div>
                      <span className="text-[11px] font-medium text-slate-400">{item.month}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-center gap-6 mt-4 text-xs font-medium">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#6EE7B7]" />
                    <span className="text-slate-300">Income</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C8795A]" />
                    <span className="text-slate-300">Expenses</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
