"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  AndroidIcon,
  AppleIcon,
  DownloadIcon,
  GithubIcon,
  LinuxIcon,
  LockIcon,
  ShieldIcon,
  SmartphoneIcon,
  WindowsIcon,
} from "./icons";

const platforms = [
  {
    name: "Windows",
    version: "v2.1.4 (Latest)",
    req: "Windows 10 / 11 (64-bit)",
    format: "Setup Installer (.exe)",
    size: "139 MB",
    icon: WindowsIcon,
    featured: true,
    available: true,
    downloadUrl: "https://github.com/RishiBose961/Acctx-Web/releases/download/Acctx214/Acctx-Windows-2.1.4-Setup.exe",
    releaseUrl: "https://github.com/RishiBose961/Acctx-Web/releases/tag/Acctx214",
    btnLabel: "Download for Windows (.exe)",
    altBtn: "View Release Notes & Checksum",
  },
  {
    name: "macOS",
    version: "v2.1.4 (Latest)",
    req: "macOS 12+ (Apple Silicon & Intel)",
    format: "Disk Image (.dmg)",
    size: "177 MB",
    icon: AppleIcon,
    featured: false,
    available: true,
    downloadUrl: "https://github.com/RishiBose961/Acctx-Web/releases/download/Acctx214/Acctx-Mac-2.1.4-Installer.dmg",
    releaseUrl: "https://github.com/RishiBose961/Acctx-Web/releases/tag/Acctx214",
    btnLabel: "Download for macOS (.dmg)",
    altBtn: "View Release Notes & Checksum",
  },
  {
    name: "Linux",
    version: "v2.1.4 (Latest)",
    req: "Ubuntu, Debian, Fedora, Arch",
    format: "Standalone (.AppImage)",
    size: "194 MB",
    icon: LinuxIcon,
    featured: false,
    available: true,
    downloadUrl: "https://github.com/RishiBose961/Acctx-Web/releases/download/Acctx214/Acctx-Linux-2.1.4.AppImage",
    releaseUrl: "https://github.com/RishiBose961/Acctx-Web/releases/tag/Acctx214",
    btnLabel: "Download for Linux (.AppImage)",
    altBtn: "View Release Notes & Checksum",
  },
];

interface DownloadSectionProps {
  downloads?: number;
}

const SAMPLE_TOTP_CODES = ["482 917", "914 205", "376 841"];

export function DownloadSection({ downloads = 20 }: DownloadSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [totpTick, setTotpTick] = useState(20);
  const [codeIdx, setCodeIdx] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setTotpTick((prev) => {
        if (prev <= 1) {
          setCodeIdx((c) => (c + 1) % SAMPLE_TOTP_CODES.length);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [inView]);

  return (
    <section ref={sectionRef} id="download" className="relative py-20 sm:py-28 overflow-hidden bg-[#091019]">
      {/* Background Glow (zero CSS blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(200, 121, 90, 0.12), transparent 72%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-3.5 py-1 text-xs font-semibold text-[#E09A7E] mb-4">
            <DownloadIcon size={13} />
            <span>Your Next Chapter, Offline</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-5xl">
            A little more peace of mind. A lot more control.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Free and open source. No account, bank login or subscription required.
          </p>
        </div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {platforms.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "80px 0px" }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.32, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-colors duration-300 ${
                  p.available
                    ? "border-[#C8795A]/35 bg-gradient-to-b from-[#162436] to-[#121E2D] shadow-xl shadow-[#C8795A]/5 hover:border-[#C8795A]/60 hover:shadow-2xl hover:shadow-[#C8795A]/10"
                    : "border-[#223349] bg-[#121E2D] hover:border-[#223349]"
                }`}
              >
                {p.available && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#6EE7B7] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0B131E] shadow-md shadow-[#6EE7B7]/20">
                    Available Now
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B131E]/70 border border-[#223349] text-[#F3F0EA]">
                      <Icon size={24} />
                    </div>
                    <span className={`rounded px-2 py-0.5 text-xs font-mono ${
                      p.available ? "bg-[#6EE7B7]/12 text-[#6EE7B7] border border-[#6EE7B7]/30 font-bold" : "bg-[#0B131E]/50 text-slate-400"
                    }`}>
                      {p.version}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#F3F0EA]">{p.name}</h3>
                  <div className="text-xs text-slate-400 mt-1">{p.req}</div>

                  <div className="my-6 space-y-2 border-y border-[#223349] py-4 text-xs text-slate-300">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Package Type:</span>
                      <span className="font-medium text-[#F3F0EA]">{p.format}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">File Size:</span>
                      <span className="font-mono text-[#F3F0EA]">{p.size}</span>
                    </div>
                    {p.available && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Total Downloads:</span>
                        <span className="font-mono text-[#E09A7E] font-semibold">{downloads}+</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Data Storage:</span>
                      <span className="text-[#6EE7B7] font-medium">100% Offline Vault</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {p.available ? (
                    <motion.a
                      href={p.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 450, damping: 28 }}
                      className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold bg-[#C8795A] text-[#0B131E] transition-colors hover:bg-[#D88A6C] hover:shadow-lg hover:shadow-[#C8795A]/25"
                    >
                      <DownloadIcon size={14} className="stroke-[2.5]" />
                      <span>{p.btnLabel}</span>
                    </motion.a>
                  ) : (
                    <div className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-medium bg-[#0B131E]/60 text-slate-400 border border-[#223349] cursor-not-allowed">
                      <span>{p.btnLabel}</span>
                    </div>
                  )}

                  <a
                    href={p.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-[11px] text-slate-400 transition-colors hover:text-slate-300"
                  >
                    {p.altBtn}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Packages and release details are hosted on GitHub.
        </p>

        {/* Mobile Companion App for PIN Recovery */}
        <div className="mt-10 relative overflow-hidden rounded-3xl border border-[#C8795A]/30 bg-gradient-to-br from-[#162436] via-[#121E2D] to-[#0B131E] p-7 sm:p-10 shadow-2xl shadow-[#C8795A]/5">
          {/* Subtle Ambient Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle 320px at 100% 0%, rgba(200, 121, 90, 0.14), transparent 70%)",
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Copy, Steps & Download CTA */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="rounded-full bg-[#C8795A] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0B131E]">
                  Optional Companion • Android
                </span>
                <span className="rounded bg-[#6EE7B7]/12 border border-[#6EE7B7]/30 px-2.5 py-0.5 text-xs font-mono font-bold text-[#6EE7B7]">
                  v1.0.1 (Latest)
                </span>
                <span className="text-xs text-slate-400">Android (.apk) • 118 MB</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F3F0EA]">
                A recovery plan. Not another account.
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Pair <strong className="font-semibold text-[#F3F0EA]">AcctxM</strong> before you need it. Recover a forgotten Master PIN with offline codes—no internet or email reset.
              </p>

              {/* 3-Step Workflow */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    step: "01. Pair once",
                    desc: "Scan the QR code or enter the pairing key manually.",
                    accent: "text-[#E09A7E]",
                  },
                  {
                    step: "02. Keep vaults ready",
                    desc: "Save one or multiple paired desktop vaults on your phone.",
                    accent: "text-[#E09A7E]",
                  },
                  {
                    step: "03. Recover offline",
                    desc: "Generate time-based recovery codes completely offline.",
                    accent: "text-[#6EE7B7]",
                  },
                ].map((item, sIdx) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "80px 0px" }}
                    transition={{ duration: 0.3, delay: sIdx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-xl border border-[#223349] bg-[#0B131E]/60 p-3.5"
                  >
                    <div className={`text-xs font-semibold ${item.accent}`}>{item.step}</div>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Store-style Download CTA + Release Notes */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <motion.a
                  href="https://github.com/RishiBose961/Acctx-Mobile/releases/download/Acctxm101/application-72b161e5-8ea1-471b-b02a-1ed17371222a.apk"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 450, damping: 28 }}
                  className="inline-flex items-center gap-3 rounded-xl bg-[#C8795A] px-5 py-3 text-[#0B131E] transition-colors hover:bg-[#D88A6C] hover:shadow-lg hover:shadow-[#C8795A]/25"
                >
                  <AndroidIcon size={20} />
                  <div className="text-left leading-tight">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#0B131E]">
                      Available for Android
                    </div>
                    <div className="text-xs font-extrabold">
                      Get AcctxM (.apk)
                    </div>
                  </div>
                </motion.a>

                <a
                  href="https://github.com/RishiBose961/Acctx-Mobile/releases/tag/Acctxm101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#223349] bg-[#0B131E]/70 px-4 py-3 text-xs font-semibold text-slate-200 transition-colors hover:border-[#C8795A]/40 hover:bg-[#162436]"
                >
                  <GithubIcon size={15} />
                  <span>Release Notes</span>
                </a>
              </div>
            </div>

            {/* Right Column: Mobile App UI Preview Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "80px 0px" }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-67.5 rounded-[2.4rem] border-[6px] border-[#223349] bg-[#091019] p-3.5 shadow-2xl shadow-black/70">
                {/* Phone Speaker / Notch */}
                <div className="mx-auto mb-3.5 h-1.5 w-16 rounded-full bg-[#223349]" />

                {/* App Header */}
                <div className="flex items-center justify-between pb-3 border-b border-[#223349]">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C8795A]/15 text-[#E09A7E]">
                      <ShieldIcon size={14} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#F3F0EA] leading-none">AcctxM</div>
                      <div className="text-[9px] text-slate-400 mt-0.5">PIN Recovery</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#6EE7B7]/12 border border-[#6EE7B7]/30 px-2 py-0.5 text-[9px] font-semibold text-[#6EE7B7]">
                    Offline
                  </span>
                </div>

                {/* Paired Desktop Vault Card */}
                <div className="mt-3.5 rounded-2xl border border-[#C8795A]/30 bg-gradient-to-b from-[#162436] to-[#121E2D] p-3.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-slate-200">Desktop Vault #1</span>
                    <span className="text-[#6EE7B7] font-mono">{totpTick}s</span>
                  </div>
                  <div className="mt-2.5 text-center font-mono text-2xl font-extrabold tracking-[0.22em] text-[#F3F0EA] overflow-hidden h-8 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={codeIdx}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {SAMPLE_TOTP_CODES[codeIdx]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#091019]">
                    <motion.div
                      className="h-full w-full origin-left rounded-full bg-[#C8795A]"
                      animate={{ scaleX: totpTick / 30 }}
                      transition={{ duration: 0.65, ease: "easeOut" }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[9px] text-slate-400">
                    <span>Refreshes every 30s</span>
                    <span className="text-[#6EE7B7]">Ready</span>
                  </div>
                </div>

                {/* Secondary Vault Preview */}
                <div className="mt-2.5 rounded-xl border border-[#223349] bg-[#121E2D]/60 px-3 py-2.5 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-medium text-slate-300">Work Laptop Vault</div>
                    <div className="text-[9px] text-slate-400">Paired via QR Code</div>
                  </div>
                  <LockIcon size={13} className="text-slate-400" />
                </div>

                {/* Bottom Action Pill */}
                <div className="mt-3.5 flex items-center justify-center gap-1.5 rounded-xl bg-[#C8795A]/15 border border-[#C8795A]/30 py-2 text-[10px] font-bold text-[#E09A7E]">
                  <SmartphoneIcon size={12} />
                  <span>Scan Desktop QR to Pair</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
