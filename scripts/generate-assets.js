import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function generateAssets() {
  const publicDir = path.join(__dirname, "..", "public");
  const logoPath = path.join(publicDir, "White-Logo.png");

  const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="1"/>
    </pattern>
    <radialGradient id="copperGlow" cx="0.78" cy="0.35" r="0.55">
      <stop offset="0%" stop-color="#C8795A" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#C8795A" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="mintGlow" cx="0.18" cy="0.85" r="0.5">
      <stop offset="0%" stop-color="#6EE7B7" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#6EE7B7" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="headlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#D88A6C"/>
      <stop offset="50%" stop-color="#C8795A"/>
      <stop offset="100%" stop-color="#E5A98E"/>
    </linearGradient>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#162436"/>
      <stop offset="100%" stop-color="#0E1724"/>
    </linearGradient>
    <linearGradient id="accentCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1A2B40"/>
      <stop offset="100%" stop-color="#121E2D"/>
    </linearGradient>
  </defs>

  <!-- Base Background -->
  <rect width="1200" height="630" fill="#0B131E"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#copperGlow)"/>
  <rect width="1200" height="630" fill="url(#mintGlow)"/>

  <!-- Subtle Outer Frame -->
  <rect x="24" y="24" width="1152" height="582" rx="28" fill="none" stroke="#223349" stroke-width="1.5"/>

  <!-- LEFT COLUMN: Brand, Headline, Value Prop, Trust Pills -->
  <g transform="translate(72, 74)">
    <!-- Brand Text (Logo composited at x=72, y=74, size=48x48) -->
    <text x="64" y="34" fill="#F3F0EA" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="30" font-weight="800" letter-spacing="-0.5">Acctx</text>

    <!-- Version & Offline Pill -->
    <rect x="166" y="8" width="198" height="30" rx="15" fill="rgba(200,121,90,0.14)" stroke="rgba(200,121,90,0.4)" stroke-width="1"/>
    <circle cx="184" cy="23" r="4" fill="#C8795A"/>
    <text x="197" y="28" fill="#E09A7E" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700" letter-spacing="0.4">v2.1.4 • 100% OFFLINE</text>
  </g>

  <!-- Main Headline -->
  <g transform="translate(72, 198)">
    <text fill="#F3F0EA" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="54" font-weight="800" letter-spacing="-1.5">
      <tspan x="0" dy="0">Your money.</tspan>
      <tspan x="0" dy="66" fill="url(#headlineGrad)">Nobody else&apos;s business.</tspan>
    </text>

    <!-- Subtitle -->
    <text x="0" y="122" fill="#94A3B8" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="21" font-weight="400">
      <tspan x="0" dy="0">Private, offline-first personal finance &amp; bill manager.</tspan>
      <tspan x="0" dy="31">Encrypted locally on your drive with zero cloud tracking.</tspan>
    </text>
  </g>

  <!-- Feature Pills -->
  <g transform="translate(72, 415)">
    <rect x="0" y="0" width="182" height="40" rx="12" fill="#121E2D" stroke="#223349" stroke-width="1.2"/>
    <text x="18" y="25" fill="#6EE7B7" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700">✓</text>
    <text x="36" y="25" fill="#F3F0EA" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600">Encrypted Vault</text>

    <rect x="196" y="0" width="214" height="40" rx="12" fill="#121E2D" stroke="#223349" stroke-width="1.2"/>
    <text x="214" y="25" fill="#6EE7B7" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700">✓</text>
    <text x="232" y="25" fill="#F3F0EA" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600">In-Memory PDF Import</text>

    <rect x="424" y="0" width="146" height="40" rx="12" fill="#121E2D" stroke="#223349" stroke-width="1.2"/>
    <text x="442" y="25" fill="#6EE7B7" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700">✓</text>
    <text x="460" y="25" fill="#F3F0EA" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600">Multi-Bank</text>
  </g>

  <!-- Bottom CTA / Platform Line -->
  <g transform="translate(72, 515)">
    <rect x="0" y="0" width="186" height="42" rx="12" fill="#C8795A"/>
    <text x="93" y="26" text-anchor="middle" fill="#0B131E" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="800">Free &amp; Open Source</text>

    <text x="208" y="26" fill="#94A3B8" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="600">Windows • macOS • Linux • Android</text>
  </g>

  <!-- RIGHT COLUMN: App UI Preview Card -->
  <g transform="translate(728, 76)">
    <!-- Card Shadow / Outer Container -->
    <rect x="0" y="0" width="400" height="478" rx="26" fill="url(#cardGrad)" stroke="#2A3E59" stroke-width="1.5"/>

    <!-- Window Titlebar -->
    <circle cx="28" cy="28" r="5" fill="#EF4444" fill-opacity="0.85"/>
    <circle cx="46" cy="28" r="5" fill="#F59E0B" fill-opacity="0.85"/>
    <circle cx="64" cy="28" r="5" fill="#6EE7B7" fill-opacity="0.85"/>
    <text x="84" y="32" fill="#94A3B8" font-family="monospace" font-size="12" font-weight="600">Acctx Vault</text>

    <!-- Local Badge -->
    <rect x="308" y="16" width="68" height="24" rx="8" fill="rgba(110,231,183,0.14)" stroke="rgba(110,231,183,0.35)" stroke-width="1"/>
    <text x="342" y="32" text-anchor="middle" fill="#6EE7B7" font-family="monospace" font-size="11" font-weight="700">OFFLINE</text>

    <line x1="22" y1="52" x2="378" y2="52" stroke="#223349" stroke-width="1"/>

    <!-- Net Cash Flow Card -->
    <rect x="22" y="70" width="356" height="196" rx="18" fill="url(#accentCardGrad)" stroke="rgba(200,121,90,0.4)" stroke-width="1.2"/>
    <text x="42" y="100" fill="#94A3B8" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="600">Net Cash Flow</text>
    <text x="358" y="100" text-anchor="end" fill="#6EE7B7" font-family="monospace" font-size="13" font-weight="700">+54.2%</text>
    <text x="42" y="146" fill="#F3F0EA" font-family="monospace" font-size="38" font-weight="800">$3,360.00</text>

    <!-- Cash Flow Bars -->
    <rect x="42"  y="196" width="44" height="50" rx="5" fill="#6EE7B7" fill-opacity="0.78"/>
    <rect x="96"  y="210" width="44" height="36" rx="5" fill="#C8795A" fill-opacity="0.82"/>
    <rect x="150" y="180" width="44" height="66" rx="5" fill="#6EE7B7" fill-opacity="0.88"/>
    <rect x="204" y="216" width="44" height="30" rx="5" fill="#C8795A" fill-opacity="0.82"/>
    <rect x="258" y="168" width="44" height="78" rx="5" fill="#6EE7B7"/>
    <rect x="312" y="204" width="44" height="42" rx="5" fill="#C8795A"/>

    <!-- Row 1: PDF Extractor -->
    <rect x="22" y="284" width="356" height="58" rx="14" fill="#0B131E" stroke="#223349" stroke-width="1"/>
    <text x="40" y="309" fill="#F3F0EA" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700">PDF Statement Extractor</text>
    <text x="40" y="328" fill="#94A3B8" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="11">Balance Variance: 0.00</text>
    <text x="360" y="317" text-anchor="end" fill="#6EE7B7" font-family="monospace" font-size="13" font-weight="700">3/3 Checks</text>

    <!-- Row 2: Recurring Bill -->
    <rect x="22" y="354" width="356" height="58" rx="14" fill="#0B131E" stroke="#223349" stroke-width="1"/>
    <text x="40" y="379" fill="#F3F0EA" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="700">Smart Recurring Bills</text>
    <text x="40" y="398" fill="#E09A7E" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="11">Auto-Cycle • Native Alerts</text>
    <text x="360" y="387" text-anchor="end" fill="#F3F0EA" font-family="monospace" font-size="13" font-weight="700">Active</text>

    <!-- Bottom Vault Lock Pill -->
    <rect x="22" y="426" width="356" height="32" rx="10" fill="rgba(200,121,90,0.14)" stroke="rgba(200,121,90,0.35)" stroke-width="1"/>
    <text x="200" y="447" text-anchor="middle" fill="#E09A7E" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="12" font-weight="700">Master 6-Digit PIN • Zero Telemetry</text>
  </g>
</svg>
`;

  const resizedLogo = await sharp(logoPath)
    .resize(48, 48, { fit: "cover" })
    .png()
    .toBuffer();

  await sharp(Buffer.from(ogSvg))
    .composite([{ input: resizedLogo, top: 74, left: 72 }])
    .png({ quality: 95 })
    .toFile(path.join(publicDir, "og-image.png"));
  console.log("Created public/og-image.png (1200x630)");

  const iconBgSvg = `
<svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="180" height="180" rx="40" fill="#0B131E"/>
  <rect x="3" y="3" width="174" height="174" rx="37" stroke="rgba(200,121,90,0.45)" stroke-width="4"/>
</svg>
`;

  const iconLogo = await sharp(logoPath)
    .resize(132, 132, { fit: "contain" })
    .png()
    .toBuffer();

  await sharp(Buffer.from(iconBgSvg))
    .composite([{ input: iconLogo, top: 24, left: 24 }])
    .png()
    .toFile(path.join(publicDir, "apple-touch-icon.png"));
  console.log("Created public/apple-touch-icon.png (180x180)");
}

generateAssets().catch((err) => {
  console.error(err);
  process.exit(1);
});
