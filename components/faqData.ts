export interface FAQItem {
  q: string;
  a: string;
}

export const faqs: FAQItem[] = [
  {
    q: "Is Acctx really 100% offline?",
    a: "Yes. Acctx runs entirely on your local machine with zero network requests to external cloud servers. It contains no tracking scripts, analytics, or third-party cloud synchronization. Your financial documents never leave your computer.",
  },
  {
    q: "How does the Master 6-digit PIN secure my data?",
    a: "Your financial database is encrypted locally on your device. When you set a 6-digit PIN, it is salted and stretched locally using secure key derivation to generate your vault key. Acctx also includes brute-force cooldown timers to prevent automated dictionary attacks.",
  },
  {
    q: "Is Acctx free or are there hidden subscriptions?",
    a: "Acctx is 100% free and open-source. There are no monthly subscriptions, paid tiers, in-app purchases, or advertisements.",
  },
  {
    q: "How does the automatic recurring bill cycle work?",
    a: "When you mark a recurring bill as settled (e.g. rent, internet, subscriptions), Acctx logs the payment to your transaction history and calculates the exact upcoming due date based on your frequency (weekly, monthly, quarterly, or yearly) automatically.",
  },
  {
    q: "How do I backup or transfer my data to a new computer?",
    a: "Under Acctx Settings, you can click 'Export Data' to save an encrypted, portable backup of your finances. On your new computer, simply choose 'Import Data' and enter your PIN to restore everything instantly.",
  },
  {
    q: "Which operating systems are supported?",
    a: "Acctx v2.1.4 is officially released and available for Windows 10 & 11 (64-bit), macOS (Apple Silicon & Intel), and Linux (.AppImage). All desktop platforms are fully supported with 100% offline security.",
  },
  {
    q: "How can I recover my Master PIN if I forget it?",
    a: "You can recover your Master PIN using AcctxM (v1.0.1 for Android), our official mobile companion app built specifically for offline PIN recovery. Simply pair your Acctx Desktop vault with AcctxM by scanning its pairing QR code or entering the pairing key manually, and AcctxM will generate time-based (RFC 6238 TOTP) recovery codes locally on your phone.",
  },
  {
    q: "Does AcctxM require internet, cloud accounts, or single-vault limits?",
    a: "No. Just like Acctx Desktop, AcctxM works 100% offline with zero internet requests, cloud sync, or email resets. All paired vaults are stored locally on your Android device, and you can pair and manage multiple Acctx Desktop vaults from a single phone.",
  },
];
