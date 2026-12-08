import { CheckIcon, SparklesIcon } from "./icons";

const comparisonData = [
  {
    feature: "Financial data storage",
    acctx: "On your own device",
    cloud: "Provider's servers",
    spreadsheets: "Local file / Cloud sync",
  },
  {
    feature: "Cost",
    acctx: "Free & open source",
    cloud: "Free or subscription",
    spreadsheets: "Office 365 or Free",
  },
  {
    feature: "Bank connection",
    acctx: "Not required",
    cloud: "Varies by app",
    spreadsheets: "Manual entry",
  },
  {
    feature: "In-memory bank PDF import",
    acctx: "Built in (0 disk leaks)",
    cloud: "Server upload",
    spreadsheets: false,
  },
  {
    feature: "Multi-bank isolated vaults",
    acctx: "Built in",
    cloud: "Cloud-synced",
    spreadsheets: "Separate sheets",
  },
  {
    feature: "Recurring bill cycles",
    acctx: "Built in",
    cloud: "Varies by app",
    spreadsheets: false,
  },
  {
    feature: "Native desktop notifications",
    acctx: true,
    cloud: false,
    spreadsheets: false,
  },
  {
    feature: "Account to get started",
    acctx: "No account",
    cloud: "Typically required",
    spreadsheets: "Google / MS Account",
  },
  {
    feature: "Telemetry",
    acctx: "None in Acctx",
    cloud: "Varies by app",
    spreadsheets: "Varies by app",
  },
];

export function Comparison() {
  return (
    <section id="comparison" className="relative py-20 sm:py-28 border-t border-[#223349] bg-[#0E1724]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C8795A]/30 bg-[#C8795A]/12 px-3.5 py-1 text-xs font-semibold text-[#E09A7E] mb-4">
            <SparklesIcon size={13} />
            <span>A Different Kind of Finance App</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#F3F0EA] sm:text-5xl">
            Choose what you&apos;re comfortable sharing.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Acctx is built for people who want manual control and local storage—not automatic bank syncing.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#223349] bg-[#121E2D] shadow-2xl">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#223349] bg-[#162436]">
                <th className="py-4 px-6 font-semibold text-slate-400">What matters to you</th>
                <th className="py-4 px-6 font-bold text-[#E09A7E] bg-[#C8795A]/12 border-x border-[#C8795A]/25">
                  <div className="flex items-center gap-2">
                    <span>Acctx</span>
                    <span className="rounded bg-[#C8795A]/20 px-2 py-0.5 text-[10px] font-bold text-[#E09A7E]">
                      Recommended
                    </span>
                  </div>
                </th>
                <th className="py-4 px-6 font-semibold text-slate-400">Cloud-first apps</th>
                <th className="py-4 px-6 font-semibold text-slate-400">Spreadsheets (Excel/Sheets)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#223349]/70">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#162436]/50 transition-colors">
                  <td className="py-4 px-6 font-medium text-[#F3F0EA]">{row.feature}</td>

                  {/* Acctx Column */}
                  <td className="py-4 px-6 font-bold text-[#F3F0EA] bg-[#C8795A]/6 border-x border-[#C8795A]/25">
                    {typeof row.acctx === "boolean" ? (
                      row.acctx ? (
                        <div className="flex items-center gap-2 text-[#6EE7B7]">
                          <CheckIcon size={18} />
                          <span>Included</span>
                        </div>
                      ) : (
                        <span className="text-slate-500">—</span>
                      )
                    ) : (
                      <span className="text-[#6EE7B7]">{row.acctx}</span>
                    )}
                  </td>

                  {/* Cloud Apps Column */}
                  <td className="py-4 px-6 text-slate-400">
                    {typeof row.cloud === "boolean" ? (
                      row.cloud ? (
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <CheckIcon size={16} />
                          <span>Yes</span>
                        </div>
                      ) : (
                        <span className="text-rose-400/80">✕ No</span>
                      )
                    ) : (
                      <span>{row.cloud}</span>
                    )}
                  </td>

                  {/* Spreadsheets Column */}
                  <td className="py-4 px-6 text-slate-400">
                    {typeof row.spreadsheets === "boolean" ? (
                      row.spreadsheets ? (
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <CheckIcon size={16} />
                          <span>Yes</span>
                        </div>
                      ) : (
                        <span className="text-rose-400/80">✕ Manual only</span>
                      )
                    ) : (
                      <span>{row.spreadsheets}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">
          Category-level overview; not a product-by-product audit. Features, pricing, and privacy practices vary by provider and setup.
        </p>
      </div>
    </section>
  );
}
