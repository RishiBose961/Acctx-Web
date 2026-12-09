"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRightIcon, ChevronDownIcon, GithubIcon, SparklesIcon } from "./icons";
import { faqs } from "./faqData";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative py-20 sm:py-28 border-t border-[#223349] bg-[#0E1724]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Header + Support Column (MoneyMatter 1/3 Split) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-3.5 py-1 text-xs font-semibold text-[#E09A7E] mb-4">
                <SparklesIcon size={13} />
                <span>A Few Good Questions</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-4xl">
                Clear answers. No fine print.
              </h2>
              <p className="mt-3 text-base text-slate-400">
                A little context before you make yourself at home.
              </p>
            </div>

            <div className="rounded-2xl border border-[#223349] bg-[#121E2D]/85 p-6 space-y-4 shadow-xl">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#F3F0EA]">
                  Still have questions about Acctx?
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Explore our{" "}
                  <a
                    href="https://github.com/RishiBose961/Acctx-Web#readme"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E09A7E] underline underline-offset-2 hover:text-[#F3F0EA] font-medium transition-colors"
                  >
                    Documentation on GitHub
                  </a>{" "}
                  or reach out directly by{" "}
                  <a
                    href="https://github.com/RishiBose961/Acctx-Web/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E09A7E] underline underline-offset-2 hover:text-[#F3F0EA] font-medium transition-colors"
                  >
                    opening an issue
                  </a>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="https://github.com/RishiBose961/Acctx-Web"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#223349] bg-[#0B131E]/70 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-all hover:bg-[#162436] hover:text-[#F3F0EA]"
                  aria-label="View Acctx GitHub Repository"
                >
                  <GithubIcon size={14} />
                  <span>Read GitHub Docs</span>
                </a>
                <a
                  href="https://github.com/RishiBose961/Acctx-Web/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C8795A] px-3.5 py-2 text-xs font-bold text-[#0B131E] transition-all hover:bg-[#D88A6C] shadow-lg shadow-[#C8795A]/20"
                  aria-label="Ask questions on Acctx GitHub issues"
                >
                  <span>Ask on GitHub</span>
                  <ArrowUpRightIcon size={13} className="stroke-[2.5]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Accordion List (2/3 Split) */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-[#223349] bg-[#121E2D]/70 transition-colors hover:border-[#C8795A]/40 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm sm:text-base font-semibold text-[#F3F0EA] focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="shrink-0 text-[#E09A7E]"
                    >
                      <ChevronDownIcon size={18} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#223349]/70 px-5 pb-5 pt-3 text-xs sm:text-sm leading-relaxed text-slate-400">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
