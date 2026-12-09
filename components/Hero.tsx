"use client";

import { AnimatePresence, motion } from "motion/react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import {
  AppleIcon,
  CheckIcon,
  ChevronDownIcon,
  DownloadIcon,
  LinuxIcon,
  LockIcon,
  ShieldIcon,
  SparklesIcon,
  WifiOffIcon,
  WindowsIcon,
} from "./icons";

interface PlatformInfo {
  os: "windows" | "mac" | "linux";
  label: string;
  ext: string;
  filename: string;
  badge: string;
  available: boolean;
  downloadUrl: string;
}

interface HeroProps {
  downloads?: number;
}

// Deterministic particle layout so SSR and client hydration always match cleanly
const HERO_SNOW_FLAKES = Array.from({ length: 34 }, (_, i) => {
  const n = i + 1;
  return {
    x: `${((n * 37) % 94) + 3}%`,
    s: `${(2.5 + ((n * 7) % 6) * 0.45).toFixed(2)}px`,
    o: (0.26 + ((n * 11) % 7) * 0.06).toFixed(2),
    d: `${12 + ((n * 5) % 9)}s`,
    w: `-${((n * 3.7) % 18).toFixed(1)}s`,
    sway: `${(i % 2 === 0 ? 1 : -1) * (8 + ((n * 3) % 10))}px`,
  };
});

export function Hero({ downloads = 20 }: HeroProps) {
  const [platform, setPlatform] = useState<PlatformInfo>({
    os: "windows",
    label: "Download for Windows",
    ext: "Windows 10 / 11 (64-bit)",
    filename: "Acctx-Windows-2.1.4-Setup.exe",
    badge: "v2.1.4 (139 MB)",
    available: true,
    downloadUrl:
      "https://github.com/RishiBose961/Acctx-Web/releases/download/Acctx214/Acctx-Windows-2.1.4-Setup.exe",
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Spendee-inspired smooth two-stage scroll state (IntersectionObserver sentinel = zero forced reflow)
  const heroRef = useRef<HTMLElement>(null);
  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  const selectOS = (os: "windows" | "mac" | "linux") => {
    if (os === "windows") {
      setPlatform({
        os: "windows",
        label: "Download for Windows",
        ext: "Windows 10 / 11 (64-bit)",
        filename: "Acctx-Windows-2.1.4-Setup.exe",
        badge: "v2.1.4 (139 MB)",
        available: true,
        downloadUrl:
          "https://github.com/RishiBose961/Acctx-Web/releases/download/Acctx214/Acctx-Windows-2.1.4-Setup.exe",
      });
    } else if (os === "mac") {
      setPlatform({
        os: "mac",
        label: "Download for macOS",
        ext: "macOS 12+ (Apple Silicon & Intel)",
        filename: "Acctx-Mac-2.1.4-Installer.dmg",
        badge: "v2.1.4 (177 MB)",
        available: true,
        downloadUrl:
          "https://github.com/RishiBose961/Acctx-Web/releases/download/Acctx214/Acctx-Mac-2.1.4-Installer.dmg",
      });
    } else {
      setPlatform({
        os: "linux",
        label: "Download for Linux",
        ext: "Ubuntu, Debian, Fedora, Arch",
        filename: "Acctx-Linux-2.1.4.AppImage",
        badge: "v2.1.4 (194 MB)",
        available: true,
        downloadUrl:
          "https://github.com/RishiBose961/Acctx-Web/releases/download/Acctx214/Acctx-Linux-2.1.4.AppImage",
      });
    }
    setDropdownOpen(false);
  };

  useEffect(() => {
    if (typeof window !== "undefined" && navigator.userAgent) {
      const ua = navigator.userAgent.toLowerCase();
      if (ua.includes("mac")) {
        const raf = requestAnimationFrame(() => selectOS("mac"));
        return () => cancelAnimationFrame(raf);
      } else if (ua.includes("linux")) {
        const raf = requestAnimationFrame(() => selectOS("linux"));
        return () => cancelAnimationFrame(raf);
      }
    }
  }, []);

  // Close OS dropdown when clicking outside
  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-x-clip pt-8 pb-16 sm:pt-12 sm:pb-20 lg:py-20"
    >
      {/* Static Radial Glow (Zero Blur Filter Pass on Scroll) */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <div
          className="h-full w-full max-w-205"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 42%, rgba(200, 121, 90, 0.16), transparent 72%)",
          }}
        />
      </div>

      {/* Subtle Hero-Scoped Falling Snow (pure CSS GPU transform, pauses when scrolled past) */}
      <div
        aria-hidden="true"
        className={`hero-snow z-0 ${isHeroVisible ? "" : "hero-snow-paused"}`}
      >
        {HERO_SNOW_FLAKES.map((flake, idx) => (
          <span
            key={idx}
            className="hero-snow-flake"
            style={
              {
                "--x": flake.x,
                "--s": flake.s,
                "--o": flake.o,
                "--d": flake.d,
                "--w": flake.w,
                "--sway": flake.sway,
              } as CSSProperties
            }
          >
            <span className="hero-snow-dot" />
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Headline + Action CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left relative z-20">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-4 py-1.5 text-xs font-medium text-[#E09A7E] mb-6">
                <span className="flex h-2 w-2 rounded-full bg-[#C8795A]" />
                <SparklesIcon size={14} />
                <span>Acctx v2.1.4 — A quiet home for your finances</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-5xl xl:text-6xl leading-[1.08]">
                Your money.{" "}
                <span className="bg-linear-to-r from-[#D88A6C] via-[#C8795A] to-[#E5A98E] bg-clip-text text-transparent">
                  Nobody else&apos;s business.
                </span>
              </h1>

              <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base text-slate-400 sm:text-lg leading-relaxed">
                Multi-bank accounting, recurring bill cycles, and in-memory PDF
                statement extraction—{" "}
                <strong className="font-semibold text-[#F3F0EA]">
                  encrypted locally on your computer
                </strong>
                , with zero telemetry.
              </p>
            </motion.div>

            {/* Main Download CTA Hub + Smooth Push-Down OS Drawer */}
            <motion.div
              ref={dropdownContainerRef}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-30 mt-8"
            >
              <div className="flex items-center lg:items-start justify-center gap-3 sm:flex-row lg:justify-start">
                <div className="flex sm:flex-row items-center gap-2">
                  {/* Primary Download Button */}
                  <a
                    id="hero-download-btn"
                    href={platform.downloadUrl}
                    target={platform.available ? "_blank" : undefined}
                    rel={platform.available ? "noopener noreferrer" : undefined}
                    className={`group relative flex rounded-full max-w-full items-center justify-center gap-3 sm:gap-3.5 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-bold shadow-xl transition-transform active:scale-95 ${
                      platform.available
                        ? "bg-linear-to-r from-[#C8795A] to-[#D88A6C] text-[#0B131E] shadow-[#C8795A]/25 hover:from-[#D88A6C] hover:to-[#E09A7E] hover:shadow-2xl hover:shadow-[#C8795A]/35"
                        : "bg-[#121E2D] text-[#F3F0EA] border border-[#223349] hover:bg-[#162436]"
                    }`}
                  >
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                        platform.available
                          ? "bg-[#0B131E]/15 text-[#0B131E]"
                          : "bg-white/10 text-[#F3F0EA]"
                      }`}
                    >
                      {platform.os === "windows" && <WindowsIcon size={18} />}
                      {platform.os === "mac" && <AppleIcon size={18} />}
                      {platform.os === "linux" && <LinuxIcon size={18} />}
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-1.5 leading-none">
                        <span>{platform.label}</span>
                        <DownloadIcon
                          size={16}
                          className="transition-transform group-hover:translate-y-0.5"
                        />
                      </div>
                      <span
                        className={`text-[11px] font-medium ${
                          platform.available
                            ? "text-[#0B131E]"
                            : "text-slate-400"
                        }`}
                      >
                        {platform.available
                          ? `${platform.ext} • Free (${platform.badge.split("(")[1] || "139 MB)"}`
                          : "In Development • Available Soon"}
                      </span>
                    </div>
                  </a>

                  {/* Platform Selector Toggle Button */}
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    aria-expanded={dropdownOpen}
                    className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-3.5 text-xs font-semibold transition-transform active:scale-95 ${
                      dropdownOpen
                        ? "border-[#C8795A]/50 bg-[#162436] text-[#E09A7E]"
                        : "border-[#223349] bg-[#121E2D]/80 text-slate-300 hover:bg-[#162436] hover:text-[#F3F0EA]"
                    }`}
                    aria-label="Select alternative operating system"
                    title="Select another operating system"
                  >
                    <span>Other OS</span>
                    <ChevronDownIcon
                      size={14}
                      className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {/* Secondary CTA: Live Interactive Demo */}
                  <a
                    href="#preview"
                    className="flex items-center gap-2 rounded-xl border border-[#223349] bg-[#121E2D]/80 px-5 py-3.5 text-sm font-semibold text-[#F3F0EA] transition-transform hover:bg-[#162436] hover:border-[#C8795A]/40 active:scale-95"
                  >
                    <span>Live Preview</span>
                    <span className="rounded bg-[#C8795A]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#E09A7E]">
                      Demo
                    </span>
                  </a>
                </div>
              </div>

              {/* Floating OS Drawer Popover — overlays smoothly without shifting below-fold content */}
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 right-0 top-full mt-3 z-40 origin-top"
                  >
                    <div className="mx-auto lg:mx-0 max-w-xl rounded-2xl border border-[#223349] bg-[#121E2D] p-2 shadow-2xl shadow-black/60 grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-left">
                      <button
                        type="button"
                        onClick={() => selectOS("windows")}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition-transform active:scale-[0.98] ${
                          platform.os === "windows"
                            ? "bg-[#C8795A]/20 text-[#E09A7E] font-semibold border border-[#C8795A]/30"
                            : "text-slate-300 hover:bg-[#162436] border border-transparent"
                        }`}
                      >
                        <WindowsIcon size={16} className="shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate">Windows</span>
                            {platform.os === "windows" && (
                              <CheckIcon size={12} className="shrink-0" />
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            .exe • 139 MB
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => selectOS("mac")}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition-transform active:scale-[0.98] ${
                          platform.os === "mac"
                            ? "bg-[#C8795A]/20 text-[#E09A7E] font-semibold border border-[#C8795A]/30"
                            : "text-slate-300 hover:bg-[#162436] border border-transparent"
                        }`}
                      >
                        <AppleIcon size={16} className="shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate">macOS</span>
                            {platform.os === "mac" && (
                              <CheckIcon size={12} className="shrink-0" />
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            .dmg • 177 MB
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => selectOS("linux")}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition-transform active:scale-[0.98] ${
                          platform.os === "linux"
                            ? "bg-[#C8795A]/20 text-[#E09A7E] font-semibold border border-[#C8795A]/30"
                            : "text-slate-300 hover:bg-[#162436] border border-transparent"
                        }`}
                      >
                        <LinuxIcon size={16} className="shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate">Linux</span>
                            {platform.os === "linux" && (
                              <CheckIcon size={12} className="shrink-0" />
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            .AppImage • 194 MB
                          </div>
                        </div>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Social Proof & Trust Row (Lower z-index than CTA dropdown) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 mt-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-xs font-medium text-slate-400">
                <span className="flex h-2 w-2 rounded-full bg-[#6EE7B7]" />
                <span>
                  <strong className="text-[#F3F0EA] font-semibold">
                    {downloads}+
                  </strong>{" "}
                  downloads on GitHub
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  •
                </span>
                <span>100% Free &amp; Open Source</span>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
                <div className="flex items-center gap-1.5">
                  <WifiOffIcon size={14} className="text-[#6EE7B7]" />
                  <span>In-memory PDF import</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <LockIcon size={14} className="text-[#6EE7B7]" />
                  <span>Encrypted local vault</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldIcon size={14} className="text-[#C8795A]" />
                  <span>Multi-bank isolated</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Smartphone & Desktop Vault Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6 relative z-10 flex flex-col items-center justify-center"
          >
            <div className="relative w-full max-w-[490px] flex items-center justify-center lg:justify-end py-4">
              {/* Desktop Window Card */}
              <div className="hidden sm:block absolute left-0 top-10 w-[290px] rounded-2xl border border-[#223349] bg-[#121E2D] p-4 shadow-2xl translate-y-6 scale-95">
                <div className="flex items-center justify-between border-b border-[#223349] pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#6EE7B7]/80" />
                    <span className="ml-2 text-[10px] font-mono text-slate-400">
                      Acctx Desktop
                    </span>
                  </div>
                  <span className="rounded bg-[#6EE7B7]/15 px-1.5 py-0.5 text-[9px] font-mono text-[#6EE7B7]">
                    LOCAL
                  </span>
                </div>

                <div className="mt-3 space-y-2.5">
                  <div className="rounded-xl border border-[#223349] bg-[#0B131E]/85 p-3">
                    <div className="text-[10px] text-slate-400">
                      Primary Bank Ledger
                    </div>
                    <div className="text-lg font-extrabold text-[#F3F0EA] font-mono mt-0.5">
                      $3,360.00
                    </div>
                  </div>
                  <div className="rounded-xl border border-[#223349] bg-[#0B131E]/85 p-3 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-300 font-medium">
                        PDF Extractor
                      </span>
                      <span className="text-[#6EE7B7] font-mono font-bold">
                        3/3 Checks
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-400">Balance Variance</span>
                      <span className="text-[#6EE7B7] font-mono">0.00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Upright Smartphone Mockup */}
              <div className="relative z-10 w-[268px] sm:w-[280px] rounded-[2.6rem] border-[6px] border-[#223349] bg-[#091019] p-3.5 shadow-2xl shadow-black/80 lg:-translate-x-8">
                <div
                  className="animate-float-slow"
                  style={{
                    animationPlayState: isHeroVisible ? "running" : "paused",
                  }}
                >
                  {/* Phone Notch */}
                  <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-[#223349]" />

                  {/* Phone Screen Viewport */}
                  <div className="relative overflow-hidden rounded-2xl border border-[#223349]/80 bg-[#0E1724] p-3.5">
                    <div>
                      <div className="flex items-center justify-between pb-2.5 border-b border-[#223349]">
                        <div>
                          <div className="text-xs font-bold text-[#F3F0EA]">
                            Acctx Vault
                          </div>
                          <div className="text-[9px] text-slate-400">
                            Monthly Snapshot
                          </div>
                        </div>
                        <span className="rounded-full bg-[#6EE7B7]/12 border border-[#6EE7B7]/30 px-2 py-0.5 text-[9px] font-semibold text-[#6EE7B7]">
                          Offline
                        </span>
                      </div>

                      <div className="mt-3 rounded-xl border border-[#C8795A]/30 bg-gradient-to-br from-[#162436] to-[#121E2D] p-3">
                        <div className="flex items-center justify-between text-[10px] text-slate-400">
                          <span>Net Cash Flow</span>
                          <span className="text-[#6EE7B7] font-semibold">
                            +54.2%
                          </span>
                        </div>
                        <div className="mt-1 text-2xl font-extrabold text-[#F3F0EA] font-mono">
                          $3,360.00
                        </div>
                        {/* Animated Cash Flow Bars inside Phone */}
                        <div className="mt-3 flex items-end gap-1.5 h-12">
                          <span className="flex-1 rounded-t bg-[#6EE7B7]/75 h-[62%]" />
                          <span className="flex-1 rounded-t bg-[#C8795A]/80 h-[44%]" />
                          <span className="flex-1 rounded-t bg-[#6EE7B7]/85 h-[82%]" />
                          <span className="flex-1 rounded-t bg-[#C8795A]/80 h-[38%]" />
                          <span className="flex-1 rounded-t bg-[#6EE7B7] h-[95%]" />
                          <span className="flex-1 rounded-t bg-[#C8795A] h-[50%]" />
                        </div>
                      </div>

                      <div className="mt-3 space-y-2">
                        <div className="text-[9px] font-mono uppercase tracking-wider text-slate-400">
                          Upcoming Auto-Cycles
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-[#223349] bg-[#0B131E]/80 px-3 py-2">
                          <div>
                            <div className="text-[11px] font-semibold text-[#F3F0EA]">
                              Home Fiber
                            </div>
                            <div className="text-[9px] text-amber-400">
                              Due Today • Auto
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold text-[#F3F0EA]">
                            -$79
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-[#223349] bg-[#0B131E]/80 px-3 py-2">
                          <div>
                            <div className="text-[11px] font-semibold text-[#F3F0EA]">
                              Health Plan
                            </div>
                            <div className="text-[9px] text-slate-400">
                              In 3 days
                            </div>
                          </div>
                          <span className="text-xs font-mono font-bold text-[#F3F0EA]">
                            -$210
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
