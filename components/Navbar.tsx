"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { DownloadIcon, GithubIcon } from "./icons";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 28;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-16 w-full">
      {/* Docked full-width backdrop (GPU opacity cross-fade, no backdrop-filter stall on scroll) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-b border-[#223349] bg-[#0B131E]/95 transition-opacity duration-300 ${
          scrolled ? "opacity-0" : "opacity-100"
        }`}
      />
      {/* Scrolled floating pill backdrop (GPU opacity cross-fade, zero layout shift) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-3 sm:inset-x-6 top-1.5 bottom-1.5 mx-auto max-w-6xl rounded-full border border-[#223349] bg-[#121E2D]/95 shadow-2xl shadow-black/45 transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl p-0.5 shadow-lg shadow-[#C8795A]/20 transition-transform group-hover:scale-105">
            <Image
              src="/White-Logo.png"
              alt="Acctx Logo"
              width={36}
              height={36}
              priority
              sizes="36px"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-white">Acctx</span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#preview" className="hover:text-white">
            Simulation
          </a>
          <a href="#gallery" className="hover:text-white">
            App UI
          </a>
          <a href="#security" className="hover:text-white">
            Security &amp; Privacy
          </a>
          <a href="#comparison" className="hover:text-white">
            Comparison
          </a>
          <a href="#faq" className="hover:text-white">
            FAQ
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="https://github.com/RishiBose961/Acctx-Web"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/3 px-3.5 py-1.5 text-xs font-medium text-zinc-300 hover:bg-white/8 hover:text-white"
            aria-label="View Acctx repository on GitHub"
          >
            <GithubIcon size={15} />
            <span>Star on GitHub</span>
          </a>

          <motion.a
            href="#download"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className="relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#C8795A] px-4 py-2 text-xs font-semibold text-[#0B131E] transition-colors hover:bg-[#D88A6C] hover:shadow-lg hover:shadow-[#C8795A]/25"
          >
            <DownloadIcon size={14} className="stroke-[2.5]" />
            <span>Download Free</span>
          </motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#223349] text-slate-400 hover:bg-[#121E2D] hover:text-[#F3F0EA] md:hidden"
          aria-label="Toggle navigation menu"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`relative border border-[#223349] bg-[#0E1724]/98 px-4 py-6 md:hidden ${
              scrolled ? "mx-3 mt-1.5 rounded-2xl shadow-2xl" : "border-x-0 border-t-0"
            }`}
          >
          <nav className="flex flex-col gap-4 text-sm font-medium text-slate-300">
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#E09A7E] py-1"
            >
              Features
            </a>
            <a
              href="#preview"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#E09A7E] py-1"
            >
              Simulation
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#E09A7E] py-1"
            >
              App UI Gallery
            </a>
            <a
              href="#security"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#E09A7E] py-1"
            >
              Security & Privacy
            </a>
            <a
              href="#comparison"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#E09A7E] py-1"
            >
              Comparison
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-[#E09A7E] py-1"
            >
              FAQ
            </a>
            <div className="pt-4 flex flex-col gap-3">
              <a
                href="#download"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#C8795A] py-2.5 text-xs font-semibold text-[#0B131E] hover:bg-[#D88A6C]"
              >
                <DownloadIcon size={14} className="stroke-[2.5]" />
                <span>Download App Free</span>
              </a>
              <a
                href="https://github.com/RishiBose961/Acctx-Web"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-[#223349] py-2 text-xs font-medium text-slate-300 hover:bg-[#121E2D]"
              >
                <GithubIcon size={15} />
                <span>GitHub Repository</span>
              </a>
            </div>
          </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
