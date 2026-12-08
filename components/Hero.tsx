"use client";

import { useEffect, useRef, useState } from "react";
import {
  AppleIcon,
  CheckIcon,
  ChevronDownIcon,
  DownloadIcon,
  LinuxIcon,
  LockIcon,
  ShieldIcon,
  SmartphoneIcon,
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

const PHONE_TOTP_CODES = ["482 917", "914 205", "376 841"];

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

  // Spendee-inspired smooth two-stage scroll state (threshold-based to keep 60fps+ zero-jank scrolling)
  const heroRef = useRef<HTMLElement>(null);
  const dropdownContainerRef = useRef<HTMLDivElement>(null);
  const [scrollStage, setScrollStage] = useState<0 | 1>(0);
  const [manualStage, setManualStage] = useState<0 | 1 | null>(null);
  const lastScrollRef = useRef(0);

  // Live animated smartphone timer & recovery code cycling
  const [phoneTick, setPhoneTick] = useState(22);
  const [phoneCodeIdx, setPhoneCodeIdx] = useState(0);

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
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const el = heroRef.current;
        if (!el) return;

        if (window.innerWidth < 1024) {
          // On smartphones, smoothly trigger Stage 1 as user scrolls down into the phone view
          setScrollStage((prev) => {
            if (window.scrollY >= 150) return 1;
            if (window.scrollY <= 90) return 0;
            return prev;
          });
        } else {
          const rect = el.getBoundingClientRect();
          const scrollable = Math.max(rect.height - window.innerHeight, 1);
          const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
          setScrollStage((prev) => {
            if (progress >= 0.30) return 1;
            if (progress <= 0.22) return 0;
            return prev;
          });
        }

        if (Math.abs(window.scrollY - lastScrollRef.current) > 48) {
          setManualStage(null);
          lastScrollRef.current = window.scrollY;
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhoneTick((prev) => {
        if (prev <= 1) {
          setPhoneCodeIdx((c) => (c + 1) % PHONE_TOTP_CODES.length);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeStage: 0 | 1 = manualStage !== null ? manualStage : scrollStage;
  const phonePercent = Math.round((phoneTick / 30) * 100);

  return (
    <section
      ref={heroRef}
      className="relative overflow-x-clip pt-6 pb-16 sm:pt-10 lg:pt-0 lg:pb-0 lg:min-h-[195vh]"
    >
      {/* Sticky Viewport Container clearing floating Navbar (top-20 = 80px) */}
      <div className="lg:sticky lg:top-20 lg:min-h-[calc(100vh-5rem)] flex items-center py-6 lg:py-10">
        {/* Static Pre-Blurred GPU Alpha Cross-Fade Glows (Zero Blur Re-Rasterization on Scroll) */}
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
          <div
            className="h-[440px] w-[580px] rounded-full bg-[#C8795A]/16 blur-[130px] transition-opacity duration-700 ease-out"
            style={{ opacity: activeStage === 0 ? 1 : 0.2 }}
          />
          <div
            className="absolute right-[12%] top-[18%] h-[380px] w-[480px] rounded-full bg-[#6EE7B7]/14 blur-[130px] transition-opacity duration-700 ease-out"
            style={{ opacity: activeStage === 1 ? 1 : 0 }}
          />
        </div>

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* LEFT COLUMN: Morphing Headline + Fixed Action CTAs */}
            <div className="lg:col-span-6 text-center lg:text-left relative z-20">
              {/* Two-Stage Cross-Fading Headline Slot (GPU transform-only) */}
              <div className="relative min-h-[245px] sm:min-h-[265px] flex flex-col justify-center">
                {/* STAGE 0 COPY */}
                <div
                  className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                    activeStage === 0
                      ? "opacity-100 translate-y-0 relative"
                      : "opacity-0 -translate-y-4 pointer-events-none absolute inset-x-0 top-0"
                  }`}
                >
                  <div className="animate-lp-rise inline-flex items-center gap-2 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-4 py-1.5 text-xs font-medium text-[#E09A7E] backdrop-blur-md mb-6">
                    <span className="flex h-2 w-2 rounded-full bg-[#C8795A] animate-ping" />
                    <SparklesIcon size={14} />
                    <span>Acctx v2.1.4 — A quiet home for your finances</span>
                  </div>

                  <h1 className="animate-lp-rise rise-delay-1 text-4xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-5xl xl:text-6xl leading-[1.08]">
                    Your money.{" "}
                    <span className="bg-linear-to-r from-[#D88A6C] via-[#C8795A] to-[#E5A98E] bg-clip-text text-transparent">
                      Nobody else&apos;s business.
                    </span>
                  </h1>

                  <p className="animate-lp-rise rise-delay-2 mt-5 max-w-xl mx-auto lg:mx-0 text-base text-slate-400 sm:text-lg leading-relaxed">
                    Multi-bank accounting, recurring bill cycles, and in-memory PDF statement extraction—{" "}
                    <strong className="font-semibold text-[#F3F0EA]">
                      encrypted locally on your computer
                    </strong>
                    , with zero telemetry.
                  </p>
                </div>

                {/* STAGE 1 COPY (Replaces Stage 0 smoothly on scroll) */}
                <div
                  className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                    activeStage === 1
                      ? "opacity-100 translate-y-0 relative"
                      : "opacity-0 translate-y-4 pointer-events-none absolute inset-x-0 top-0"
                  }`}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#6EE7B7]/30 bg-[#6EE7B7]/12 px-4 py-1.5 text-xs font-medium text-[#6EE7B7] backdrop-blur-md mb-6">
                    <SmartphoneIcon size={14} />
                    <span>Desktop Vault + AcctxM Recovery</span>
                    <span className="text-[#6EE7B7]/50">•</span>
                    <span>100% Offline</span>
                  </div>

                  <div className="text-4xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-5xl xl:text-6xl leading-[1.08]">
                    One local vault.{" "}
                    <span className="bg-linear-to-r from-[#6EE7B7] via-[#9EEFD0] to-[#C8795A] bg-clip-text text-transparent">
                      Always in your hands.
                    </span>
                  </div>

                  <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base text-slate-400 sm:text-lg leading-relaxed">
                    Run your full multi-bank workspace on{" "}
                    <strong className="font-semibold text-[#F3F0EA]">Windows, macOS, or Linux</strong>
                    , and keep <strong className="font-semibold text-[#F3F0EA]">AcctxM</strong> paired on Android so offline PIN recovery never needs a server.
                  </p>
                </div>
              </div>

              {/* Main Download CTA Hub + Smooth Push-Down OS Drawer */}
              <div ref={dropdownContainerRef} className="animate-lp-rise rise-delay-3 relative z-30 mt-8">
                <div className="flex flex-col items-center lg:items-start justify-center gap-3 sm:flex-row lg:justify-start">
                  <div className="inline-flex flex-col sm:flex-row items-center gap-2">
                    {/* Primary Download Button */}
                    <a
                      id="hero-download-btn"
                      href={platform.downloadUrl}
                      target={platform.available ? "_blank" : undefined}
                      rel={platform.available ? "noopener noreferrer" : undefined}
                      className={`group relative flex items-center justify-center gap-3.5 rounded-xl px-6 py-3.5 text-sm sm:text-base font-bold shadow-xl transition-all active:scale-95 ${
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
                            platform.available ? "text-[#0B131E]/75" : "text-slate-400"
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
                      className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-3.5 text-xs font-semibold transition-colors ${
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
                  </div>

                  {/* Secondary CTA: Live Interactive Demo */}
                  <a
                    href="#preview"
                    className="flex items-center gap-2 rounded-xl border border-[#223349] bg-[#121E2D]/80 px-5 py-3.5 text-sm font-semibold text-[#F3F0EA] transition-all hover:bg-[#162436] hover:border-[#C8795A]/40 active:scale-95"
                  >
                    <span>Live Preview</span>
                    <span className="rounded bg-[#C8795A]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#E09A7E]">
                      Demo
                    </span>
                  </a>
                </div>

                {/* Smooth Collapsible OS Drawer — pushes trust strip down smoothly & returns on close */}
                <div
                  className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    dropdownOpen
                      ? "grid-rows-[1fr] opacity-100 mt-3"
                      : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mx-auto lg:mx-0 max-w-xl rounded-2xl border border-[#223349] bg-[#121E2D] p-2 shadow-2xl grid grid-cols-1 sm:grid-cols-3 gap-1.5 text-left">
                      <button
                        type="button"
                        onClick={() => selectOS("windows")}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                          platform.os === "windows"
                            ? "bg-[#C8795A]/20 text-[#E09A7E] font-semibold border border-[#C8795A]/30"
                            : "text-slate-300 hover:bg-[#162436] border border-transparent"
                        }`}
                      >
                        <WindowsIcon size={16} className="shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate">Windows</span>
                            {platform.os === "windows" && <CheckIcon size={12} className="shrink-0" />}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">.exe • 139 MB</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => selectOS("mac")}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                          platform.os === "mac"
                            ? "bg-[#C8795A]/20 text-[#E09A7E] font-semibold border border-[#C8795A]/30"
                            : "text-slate-300 hover:bg-[#162436] border border-transparent"
                        }`}
                      >
                        <AppleIcon size={16} className="shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate">macOS</span>
                            {platform.os === "mac" && <CheckIcon size={12} className="shrink-0" />}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">.dmg • 177 MB</div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => selectOS("linux")}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                          platform.os === "linux"
                            ? "bg-[#C8795A]/20 text-[#E09A7E] font-semibold border border-[#C8795A]/30"
                            : "text-slate-300 hover:bg-[#162436] border border-transparent"
                        }`}
                      >
                        <LinuxIcon size={16} className="shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate">Linux</span>
                            {platform.os === "linux" && <CheckIcon size={12} className="shrink-0" />}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">.AppImage • 194 MB</div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Proof & Trust Row (Lower z-index than CTA dropdown) */}
              <div className="animate-lp-rise rise-delay-4 relative z-10 mt-6 space-y-4">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-xs font-medium text-slate-400">
                  <span className="flex h-2 w-2 rounded-full bg-[#6EE7B7] animate-pulse" />
                  <span>
                    <strong className="text-[#F3F0EA] font-semibold">{downloads}+</strong> downloads on GitHub
                  </span>
                  <span className="text-slate-600">•</span>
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
              </div>
            </div>

            {/* RIGHT COLUMN: Spendee-Style Animated Smartphone + Rising Desktop Vault Card */}
            <div className="lg:col-span-6 relative z-10 flex flex-col items-center justify-center">
              <div className="relative w-full max-w-[490px] flex items-center justify-center lg:justify-end py-4">
                {/* Sliding Desktop Window Card (Rises smoothly via GPU transform/opacity) */}
                <div
                  className={`hidden sm:block absolute left-0 top-10 w-[290px] rounded-2xl border border-[#223349] bg-[#121E2D] p-4 shadow-2xl transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                    activeStage === 1
                      ? "opacity-100 translate-y-0 scale-100"
                      : "opacity-40 translate-y-8 scale-95"
                  }`}
                >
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
                      <div className="text-[10px] text-slate-400">Primary Bank Ledger</div>
                      <div className="text-lg font-extrabold text-[#F3F0EA] font-mono mt-0.5">
                        $3,360.00
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#223349] bg-[#0B131E]/85 p-3 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-slate-300 font-medium">PDF Extractor</span>
                        <span className="text-[#6EE7B7] font-mono font-bold">3/3 Checks</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-slate-400">Balance Variance</span>
                        <span className="text-[#6EE7B7] font-mono">0.00</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sticky Animated Smartphone Mockup (Always Upright - Zero Tilt) */}
                <div
                  className={`relative z-10 w-[268px] sm:w-[280px] rounded-[2.6rem] border-[6px] border-[#223349] bg-[#091019] p-3.5 shadow-2xl shadow-black/80 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform animate-lp-rise rise-delay-2 ${
                    activeStage === 1 ? "lg:translate-x-2" : "lg:-translate-x-8"
                  }`}
                >
                  <div className="animate-float-slow">
                    {/* Phone Notch */}
                    <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-[#223349]" />

                    {/* Dynamic Phone Screen Viewport */}
                    <div className="relative min-h-[348px] overflow-hidden rounded-2xl border border-[#223349]/80 bg-[#0E1724] p-3.5">
                      {/* SCREEN STAGE 0: Live Cash Flow & Recurring Dues */}
                      <div
                        className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                          activeStage === 0
                            ? "opacity-100 translate-y-0 relative"
                            : "opacity-0 -translate-y-4 pointer-events-none absolute inset-3.5"
                        }`}
                      >
                        <div className="flex items-center justify-between pb-2.5 border-b border-[#223349]">
                          <div>
                            <div className="text-xs font-bold text-[#F3F0EA]">Acctx Vault</div>
                            <div className="text-[9px] text-slate-400">Monthly Snapshot</div>
                          </div>
                          <span className="rounded-full bg-[#6EE7B7]/12 border border-[#6EE7B7]/30 px-2 py-0.5 text-[9px] font-semibold text-[#6EE7B7]">
                            Offline
                          </span>
                        </div>

                        <div className="mt-3 rounded-xl border border-[#C8795A]/30 bg-gradient-to-br from-[#162436] to-[#121E2D] p-3">
                          <div className="flex items-center justify-between text-[10px] text-slate-400">
                            <span>Net Cash Flow</span>
                            <span className="text-[#6EE7B7] font-semibold">+54.2%</span>
                          </div>
                          <div className="mt-1 text-2xl font-extrabold text-[#F3F0EA] font-mono">
                            $3,360.00
                          </div>
                          {/* Animated Cash Flow Bars inside Phone */}
                          <div className="mt-3 flex items-end gap-1.5 h-12">
                            <span className="flex-1 rounded-t bg-[#6EE7B7]/75 h-[62%] animate-pulse" />
                            <span className="flex-1 rounded-t bg-[#C8795A]/80 h-[44%]" />
                            <span className="flex-1 rounded-t bg-[#6EE7B7]/85 h-[82%]" />
                            <span className="flex-1 rounded-t bg-[#C8795A]/80 h-[38%] animate-pulse" />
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
                              <div className="text-[9px] text-amber-400">Due Today • Auto</div>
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
                              <div className="text-[9px] text-slate-400">In 3 days</div>
                            </div>
                            <span className="text-xs font-mono font-bold text-[#F3F0EA]">
                              -$210
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* SCREEN STAGE 1: AcctxM Live Offline PIN Recovery */}
                      <div
                        className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                          activeStage === 1
                            ? "opacity-100 translate-y-0 relative"
                            : "opacity-0 translate-y-4 pointer-events-none absolute inset-3.5"
                        }`}
                      >
                        <div className="flex items-center justify-between pb-2.5 border-b border-[#223349]">
                          <div className="flex items-center gap-2">
                            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#C8795A]/15 text-[#E09A7E]">
                              <ShieldIcon size={13} />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-[#F3F0EA] leading-none">
                                AcctxM
                              </div>
                              <div className="text-[9px] text-slate-400 mt-0.5">
                                Offline Recovery
                              </div>
                            </div>
                          </div>
                          <span className="rounded-full bg-[#6EE7B7]/12 border border-[#6EE7B7]/30 px-2 py-0.5 text-[9px] font-semibold text-[#6EE7B7]">
                            QR Paired
                          </span>
                        </div>

                        <div className="mt-3 rounded-xl border border-[#C8795A]/35 bg-gradient-to-b from-[#162436] to-[#121E2D] p-3">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-semibold text-slate-200">Desktop Vault #1</span>
                            <span className="font-mono text-[#6EE7B7]">{phoneTick}s</span>
                          </div>
                          <div className="mt-2.5 text-center font-mono text-2xl font-extrabold tracking-[0.2em] text-[#F3F0EA]">
                            {PHONE_TOTP_CODES[phoneCodeIdx]}
                          </div>
                          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#091019]">
                            <div
                              className="h-full rounded-full bg-[#C8795A] transition-all duration-700"
                              style={{ width: `${phonePercent}%` }}
                            />
                          </div>
                          <div className="mt-2 flex items-center justify-between text-[9px] text-slate-400">
                            <span>Offline code ready</span>
                            <span className="text-[#6EE7B7]">Active</span>
                          </div>
                        </div>

                        <div className="mt-2.5 rounded-xl border border-[#223349] bg-[#0B131E]/80 px-3 py-2 flex items-center justify-between">
                          <div>
                            <div className="text-[10px] font-medium text-slate-300">
                              Work Laptop Vault
                            </div>
                            <div className="text-[9px] text-slate-500">Multi-vault local pair</div>
                          </div>
                          <LockIcon size={12} className="text-[#6EE7B7]" />
                        </div>

                        <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-[#C8795A]/15 border border-[#C8795A]/30 py-2 text-[10px] font-bold text-[#E09A7E]">
                          <SmartphoneIcon size={12} />
                          <span>No Internet Reset Needed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage Switcher Pill (Visual scroll cue + clickable preview toggle) */}
              <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#223349] bg-[#121E2D]/85 p-1 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setManualStage(0)}
                  className={`rounded-full px-3 py-1 transition-all ${
                    activeStage === 0
                      ? "bg-[#C8795A] text-[#0B131E]"
                      : "text-slate-400 hover:text-[#F3F0EA]"
                  }`}
                >
                  01 Vault Overview
                </button>
                <button
                  type="button"
                  onClick={() => setManualStage(1)}
                  className={`rounded-full px-3 py-1 transition-all ${
                    activeStage === 1
                      ? "bg-[#6EE7B7] text-[#0B131E]"
                      : "text-slate-400 hover:text-[#F3F0EA]"
                  }`}
                >
                  02 Desktop + AcctxM
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
