import { CheckIcon, HardDriveIcon, LockIcon, ShieldIcon, WifiOffIcon } from "./icons";

export function SecurityShowcase() {
  return (
    <section id="security" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#223349] bg-gradient-to-b from-[#121E2D] to-[#0B131E] p-8 sm:p-14 shadow-2xl relative overflow-hidden">
          {/* Spendee-Inspired Dot-Matrix Backdrop & Glow */}
          <div className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-35" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle 420px at 100% 0%, rgba(200, 121, 90, 0.14), transparent 72%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Privacy Philosophy */}
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-3.5 py-1 text-xs font-semibold text-[#E09A7E] mb-6">
                <LockIcon size={13} />
                <span>Your Data Stays Yours</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-4xl">
                Private by design. Not by a checkbox.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                No telemetry. No cloud sync. No account to create. Acctx keeps your financial records encrypted on your own computer—you choose where your backups go.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    title: "01 — Unlock with your PIN",
                    desc: "A 6-digit Master PIN protects access, with cooldowns after repeated failed attempts.",
                  },
                  {
                    title: "02 — Keep an encrypted vault",
                    desc: "Your multi-bank ledgers and recurring bills stay encrypted locally with atomic, fail-closed storage.",
                  },
                  {
                    title: "03 — Stay on your own drive",
                    desc: "Parse statements in memory and track finances with zero internet, bank login, or cloud account.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#6EE7B7]/15 text-[#6EE7B7] mt-0.5">
                      <CheckIcon size={14} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#F3F0EA]">{item.title}</h3>
                      <p className="text-xs leading-normal text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Spendee-Inspired Dotted Leader-Line Security Promises */}
              <div className="mt-8 pt-6 border-t border-[#223349] space-y-2.5 text-xs">
                {[
                  { label: "Statement PDFs parsed strictly in memory", badge: "0 disk leaks" },
                  { label: "Fail-closed stores & automatic backups", badge: "Protected" },
                  { label: "Zero telemetry & privacy-safe local logs", badge: "Offline" },
                ].map((row, idx) => (
                  <div key={idx} className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
                    <span className="text-slate-300 font-medium sm:shrink-0">{row.label}</span>
                    <span className="hidden sm:block flex-1 border-b border-dotted border-[#223349]" />
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#6EE7B7] shrink-0">
                      <span>{row.badge}</span>
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#6EE7B7]/15">
                        <CheckIcon size={10} />
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Visual Cryptographic Diagram */}
            <div className="rounded-2xl border border-[#223349] bg-[#091019]/95 p-6 sm:p-8 space-y-4">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#E09A7E] flex items-center justify-between">
                <span>Local Data Flow Diagram</span>
                <span className="text-slate-400">Air-Gapped</span>
              </div>

              {/* Step 1 */}
              <div className="flex items-center justify-between rounded-xl border border-[#223349] bg-[#121E2D]/70 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C8795A]/15 text-[#E09A7E]">
                    <LockIcon size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F3F0EA]">1. Master 6-Digit PIN</div>
                    <div className="text-[11px] text-slate-400">Derived strictly in local volatile memory</div>
                  </div>
                </div>
                <span className="text-[10px] text-[#6EE7B7] font-mono">Protected</span>
              </div>

              {/* Flow Arrow */}
              <div className="flex justify-center text-slate-400 font-mono text-xs">
                ↓ Local Key Derivation
              </div>

              {/* Step 2 */}
              <div className="flex items-center justify-between rounded-xl border border-[#223349] bg-[#121E2D]/70 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C8795A]/15 text-[#E09A7E]">
                    <ShieldIcon size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F3F0EA]">2. Authenticated Encryption</div>
                    <div className="text-[11px] text-slate-400">Atomic writes with corruption-safe backups</div>
                  </div>
                </div>
                <span className="text-[10px] text-[#6EE7B7] font-mono">Encrypted</span>
              </div>

              {/* Flow Arrow */}
              <div className="flex justify-center text-slate-400 font-mono text-xs">
                ↓ Isolated Local Storage
              </div>

              {/* Step 3 */}
              <div className="flex items-center justify-between rounded-xl border border-[#6EE7B7]/30 bg-[#6EE7B7]/8 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6EE7B7]/15 text-[#6EE7B7]">
                    <HardDriveIcon size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F3F0EA]">3. Stay on your own drive</div>
                    <div className="text-[11px] text-slate-400">Per-bank isolation with zero cloud requests</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-[#6EE7B7] font-mono">
                  <WifiOffIcon size={13} />
                  <span>Offline</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
