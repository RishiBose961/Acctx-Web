"use client";

import { useEffect, useRef, useState } from "react";

export function ArchitecturePillars() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#223349] bg-[#0B131E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Linear-Inspired Two-Tone Statement */}
        <div className="max-w-4xl">
          <div className="mb-4 text-[11px] font-mono uppercase tracking-[0.2em] text-[#E09A7E]">
            Engineered For Local Sovereignty
          </div>
          <h2 className="text-3xl font-semibold tracking-tight leading-[1.15] text-[#F3F0EA] sm:text-5xl">
            A quieter architecture for personal finance.{" "}
            <span className="text-slate-400">
              Built for fail-closed local storage, in-memory PDF verification, and offline speed—with zero cloud dependency.
            </span>
          </h2>
        </div>

        {/* 3-Column Linear FIG 0.1 / FIG 0.2 / FIG 0.3 Wireframe Grid */}
        <div className="mt-14 grid grid-cols-1 border-y border-[#223349] md:grid-cols-3 md:divide-x md:divide-[#223349] divide-y md:divide-y-0">
          {/* FIG 0.1 */}
          <div className="group flex flex-col justify-between p-7 sm:p-9 transition-colors hover:bg-[#0E1724]/70">
            <div className="text-[11px] font-mono tracking-widest text-slate-400 group-hover:text-[#E09A7E] transition-colors">
              FIG 0.1
            </div>

            {/* Isometric Stacked Encrypted BSON Vault Plates */}
            <div className="my-10 flex items-center justify-center">
              <svg
                viewBox="0 0 260 210"
                className="h-44 w-full max-w-[240px]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Bottom stacked plates */}
                {[0, 14, 28, 42, 56].map((offset, idx) => (
                  <path
                    key={idx}
                    d={`M130 ${120 + offset} L205 ${84 + offset} L130 ${48 + offset} L55 ${84 + offset} Z`}
                    stroke="#223349"
                    strokeWidth="1"
                    fill="#0E1724"
                    fillOpacity="0.55"
                    className={visible ? "animate-wire-draw" : ""}
                  />
                ))}
                {/* Elevated top plate */}
                <path
                  d="M130 98 L205 62 L130 26 L55 62 Z"
                  stroke="#94A3B8"
                  strokeOpacity="0.45"
                  strokeWidth="1.15"
                  fill="#121E2D"
                  fillOpacity="0.9"
                  className={`transition-colors duration-300 group-hover:stroke-[#C8795A] ${
                    visible ? "animate-wire-draw" : ""
                  }`}
                />
                {/* Plate side thickness */}
                <path
                  d="M55 62 L55 72 L130 108 L205 72 L205 62"
                  stroke="#94A3B8"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  className="transition-colors duration-300 group-hover:stroke-[#C8795A]/70"
                />
                {/* Center cipher ring */}
                <ellipse
                  cx="130"
                  cy="62"
                  rx="24"
                  ry="12"
                  stroke="#C8795A"
                  strokeOpacity="0.7"
                  strokeWidth="1.2"
                  className="transition-all duration-300 group-hover:stroke-[#6EE7B7]"
                />
                <ellipse
                  cx="130"
                  cy="62"
                  rx="11"
                  ry="5.5"
                  stroke="#6EE7B7"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
              </svg>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#F3F0EA]">
                Fail-closed local vault
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Protected by authenticated local encryption, atomic disk writes, and tamper-safe automatic corruption backups.
              </p>
            </div>
          </div>

          {/* FIG 0.2 */}
          <div className="group flex flex-col justify-between p-7 sm:p-9 transition-colors hover:bg-[#0E1724]/70">
            <div className="text-[11px] font-mono tracking-widest text-slate-400 group-hover:text-[#E09A7E] transition-colors">
              FIG 0.2
            </div>

            {/* Isometric Modular PDF Spatial Parse + Balance Engine */}
            <div className="my-10 flex items-center justify-center">
              <svg
                viewBox="0 0 260 210"
                className="h-44 w-full max-w-[240px]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Top block: In-memory PDF buffer */}
                <g className="transition-transform duration-500 group-hover:-translate-y-1">
                  <path
                    d="M130 22 L174 44 L130 66 L86 44 Z"
                    stroke="#94A3B8"
                    strokeOpacity="0.45"
                    strokeWidth="1.1"
                    fill="#121E2D"
                    className="group-hover:stroke-[#C8795A] transition-colors"
                  />
                  <path
                    d="M86 44 L86 72 L130 94 L174 72 L174 44 M130 66 L130 94"
                    stroke="#223349"
                    strokeWidth="1.1"
                  />
                </g>

                {/* Left block: 2D spatial column parser */}
                <g className="transition-transform duration-500 group-hover:-translate-x-1">
                  <path
                    d="M78 72 L122 94 L78 116 L34 94 Z"
                    stroke="#94A3B8"
                    strokeOpacity="0.4"
                    strokeWidth="1.1"
                    fill="#0E1724"
                  />
                  <path
                    d="M34 94 L34 128 L78 150 L122 128 L122 94 M78 116 L78 150"
                    stroke="#223349"
                    strokeWidth="1.1"
                  />
                </g>

                {/* Right block: Integer-paise verifier */}
                <g className="transition-transform duration-500 group-hover:translate-x-1">
                  <path
                    d="M182 72 L226 94 L182 116 L138 94 Z"
                    stroke="#6EE7B7"
                    strokeOpacity="0.5"
                    strokeWidth="1.1"
                    fill="#121E2D"
                  />
                  <path
                    d="M138 94 L138 128 L182 150 L226 128 L226 94 M182 116 L182 150"
                    stroke="#223349"
                    strokeWidth="1.1"
                  />
                </g>

                {/* Front block: Batch Undo Commit */}
                <g className="transition-transform duration-500 group-hover:translate-y-1">
                  <path
                    d="M130 112 L174 134 L130 156 L86 134 Z"
                    stroke="#C8795A"
                    strokeOpacity="0.7"
                    strokeWidth="1.2"
                    fill="#162436"
                  />
                  <path
                    d="M86 134 L86 164 L130 186 L174 164 L174 134 M130 156 L130 186"
                    stroke="#C8795A"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                  />
                </g>
              </svg>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#F3F0EA]">
                In-memory PDF extraction
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                2D spatial parsing with exact integer balance verification, 3 reconciliation checks, and zero raw statement writes to disk.
              </p>
            </div>
          </div>

          {/* FIG 0.3 */}
          <div className="group flex flex-col justify-between p-7 sm:p-9 transition-colors hover:bg-[#0E1724]/70">
            <div className="text-[11px] font-mono tracking-widest text-slate-400 group-hover:text-[#E09A7E] transition-colors">
              FIG 0.3
            </div>

            {/* Isometric Ascending Stepped Slices (Velocity & Multi-Bank Speed) */}
            <div className="my-10 flex items-center justify-center">
              <svg
                viewBox="0 0 260 210"
                className="h-44 w-full max-w-[240px]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {[
                  { x: 42, y: 148, h: 16, stroke: "#223349", accent: false },
                  { x: 56, y: 138, h: 24, stroke: "#223349", accent: false },
                  { x: 70, y: 128, h: 34, stroke: "#334A66", accent: false },
                  { x: 84, y: 118, h: 46, stroke: "#47658A", accent: false },
                  { x: 98, y: 108, h: 58, stroke: "#94A3B8", accent: false },
                  { x: 112, y: 98, h: 72, stroke: "#C8795A", accent: true },
                  { x: 126, y: 88, h: 86, stroke: "#6EE7B7", accent: true },
                ].map((bar, idx) => (
                  <g key={idx}>
                    <polygon
                      points={`${bar.x},${bar.y} ${bar.x + 64},${bar.y - 32} ${bar.x + 74},${bar.y - 27} ${bar.x + 10},${bar.y + 5}`}
                      fill="#121E2D"
                      stroke={bar.stroke}
                      strokeOpacity={bar.accent ? 0.9 : 0.65}
                      strokeWidth="1"
                      className="transition-all duration-300 group-hover:stroke-opacity-100"
                    />
                    <polygon
                      points={`${bar.x + 10},${bar.y + 5} ${bar.x + 74},${bar.y - 27} ${bar.x + 74},${bar.y - 27 + bar.h} ${bar.x + 10},${bar.y + 5 + bar.h}`}
                      fill="#0E1724"
                      fillOpacity="0.85"
                      stroke={bar.stroke}
                      strokeOpacity={bar.accent ? 0.65 : 0.45}
                      strokeWidth="1"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div>
              <h3 className="text-base font-bold text-[#F3F0EA]">
                Built for multi-bank speed
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Instant isolated bank switching, 365-day spending heatmap insights, recurring bill automation, and offline AcctxM PIN recovery.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
