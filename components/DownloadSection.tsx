import {
  AppleIcon,
  CheckCircle2Icon,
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

export function DownloadSection({ downloads = 20 }: DownloadSectionProps) {
  return (
    <section id="download" className="relative py-20 sm:py-28 overflow-hidden bg-[#0a0c13]">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-[500px] w-[700px] rounded-full bg-emerald-500/10 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400 mb-4">
            <DownloadIcon size={13} />
            <span>Official Desktop Release</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Download Acctx for Your Desktop
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Free forever, open-source, and offline. Windows, macOS, and Linux v2.1.4 are available now.
          </p>
        </div>

        {/* Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {platforms.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 transition-all duration-300 ${
                  p.available
                    ? "border-emerald-500/30 bg-gradient-to-b from-[#141b24] to-[#0e111a] shadow-xl shadow-emerald-500/5 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10"
                    : "border-white/10 bg-[#0e111a] hover:border-white/20"
                }`}
              >
                {p.available && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black shadow-md shadow-emerald-500/20">
                    Available Now
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-white">
                      <Icon size={24} />
                    </div>
                    <span className={`rounded px-2 py-0.5 text-xs font-mono ${
                      p.available ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-bold" : "bg-white/[0.06] text-zinc-500"
                    }`}>
                      {p.version}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white">{p.name}</h3>
                  <div className="text-xs text-zinc-400 mt-1">{p.req}</div>

                  <div className="my-6 space-y-2 border-y border-white/[0.06] py-4 text-xs text-zinc-300">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">Package Type:</span>
                      <span className="font-medium text-white">{p.format}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">File Size:</span>
                      <span className="font-mono text-white">{p.size}</span>
                    </div>
                    {p.available && (
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-500">Total Downloads:</span>
                        <span className="font-mono text-emerald-400 font-semibold">{downloads}+</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500">Data Storage:</span>
                      <span className="text-emerald-400 font-medium">100% Offline Vault</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {p.available ? (
                    <a
                      href={p.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition-all bg-emerald-500 text-black hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95"
                    >
                      <DownloadIcon size={14} className="stroke-[2.5]" />
                      <span>{p.btnLabel}</span>
                    </a>
                  ) : (
                    <div className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs font-medium bg-white/[0.04] text-zinc-500 border border-white/[0.06] cursor-not-allowed">
                      <span>{p.btnLabel}</span>
                    </div>
                  )}

                  <a
                    href={p.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-[11px] text-zinc-500 transition-colors hover:text-zinc-300"
                  >
                    {p.altBtn}
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Companion App for PIN Recovery */}
        <div className="mt-12 rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-[#121922] via-[#101620] to-[#0e111a] p-7 sm:p-8 shadow-xl shadow-emerald-500/5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                <SmartphoneIcon size={24} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black">
                    Mobile Companion
                  </span>
                  <span className="rounded bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-xs font-mono font-bold text-emerald-400">
                    v1.0.1 (Latest)
                  </span>
                  <span className="text-xs text-zinc-400">Android (.apk)</span>
                </div>
                <h3 className="text-xl font-bold text-white">
                  AcctxM — Offline PIN Recovery
                </h3>
                <p className="mt-1.5 text-sm text-zinc-300 max-w-2xl leading-relaxed">
                  AcctxM is the official Android companion app built exclusively for recovering a forgotten Acctx Desktop Master PIN. Because Acctx never stores your PIN or vault data in the cloud, AcctxM acts as your personal offline authenticator—pairing with your desktop vault once so you can regain access anytime without internet, accounts, or email resets.
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                    <div className="text-xs font-semibold text-emerald-400">1. QR or Key Pairing</div>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                      Scan your desktop vault&apos;s pairing QR code with your camera or enter the pairing key manually.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                    <div className="text-xs font-semibold text-emerald-400">2. Multi-Vault Ready</div>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                      Keep one or multiple paired desktop vaults saved locally on your phone for instant access.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                    <div className="text-xs font-semibold text-emerald-400">3. Offline TOTP Codes</div>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                      Generates time-based recovery codes completely offline using local cryptographic verification.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-400">
                  <span>
                    Package: <strong className="text-zinc-200 font-medium">Android Installer (.apk)</strong>
                  </span>
                  <span>
                    File Size: <strong className="text-zinc-200 font-mono">118 MB</strong>
                  </span>
                  <span>
                    Security: <strong className="text-emerald-400 font-medium">100% Offline TOTP</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
              <a
                href="https://github.com/RishiBose961/Acctx-Mobile/releases/download/Acctxm101/application-72b161e5-8ea1-471b-b02a-1ed17371222a.apk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-xs font-bold transition-all bg-emerald-500 text-black hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95"
              >
                <DownloadIcon size={14} className="stroke-[2.5]" />
                <span>Download AcctxM (.apk)</span>
              </a>
              <a
                href="https://github.com/RishiBose961/Acctx-Mobile/releases/tag/Acctxm101"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-[11px] text-zinc-400 transition-colors hover:text-zinc-200"
              >
                View Release Notes & Details
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
