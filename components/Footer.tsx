import { DownloadIcon, GithubIcon, ShieldIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-[#223349] bg-[#091019] py-14 text-slate-400 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-[#223349]">
          {/* Logo & Tagline */}
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C8795A]/15 border border-[#C8795A]/30 text-[#E09A7E]">
                <ShieldIcon size={16} />
              </div>
              <span className="text-lg font-bold text-[#F3F0EA] tracking-tight">
                Acctx
              </span>
              <span className="rounded bg-[#121E2D] border border-[#223349] px-1.5 py-0.5 text-[10px] font-mono text-slate-300">
                v2.1.4
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Modern, private, offline-first personal finance and smart bill
              reminder application for Windows, macOS, and Linux. Zero
              telemetry, zero cloud tracking.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              IDEA BY RISHI BOSE / DESIGN BY AYAN BANERJEE
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs">
            <div>
              <div className="font-semibold text-[#F3F0EA] uppercase tracking-wider text-[11px] mb-3">
                Product
              </div>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#features"
                    className="hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#preview"
                    className="hover:text-white transition-colors"
                  >
                    Simulation
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="hover:text-white transition-colors"
                  >
                    Desktop UI Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#download"
                    className="hover:text-white transition-colors"
                  >
                    Download App
                  </a>
                </li>
                <li>
                  <a
                    href="#security"
                    className="hover:text-white transition-colors"
                  >
                    Security & Privacy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-semibold text-[#F3F0EA] uppercase tracking-wider text-[11px] mb-3">
                Comparison
              </div>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#comparison"
                    className="hover:text-white transition-colors"
                  >
                    Acctx vs Cloud Apps
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-semibold text-[#F3F0EA] uppercase tracking-wider text-[11px] mb-3">
                Open Source
              </div>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com/RishiBose961/Acctx-Web"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <GithubIcon size={13} />
                    <span>GitHub Repo</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/RishiBose961/Acctx-Web/releases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <DownloadIcon size={13} />
                    <span>Releases</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>© 2026 Acctx. Released under the MIT Open Source License.</div>
          <div className="flex items-center gap-4">
            <span>100% Offline & Private</span>
            <span>•</span>
            <span>No Cookies / Zero Telemetry</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
