export interface FAQItem {
  q: string;
  a: string;
}

export const faqs: FAQItem[] = [
  {
    q: "Does Acctx need an internet connection?",
    a: "No. The desktop app works offline, without cloud sync, telemetry or an online account.",
  },
  {
    q: "How is my vault protected?",
    a: "Your records are encrypted locally behind a 6-digit Master PIN. Repeated failed attempts trigger cooldown protection.",
  },
  {
    q: "Does it connect to my bank?",
    a: "No bank login is required. You log income and expenses yourself, keeping control of the records you store.",
  },
  {
    q: "What happens when I mark a bill paid?",
    a: "Acctx records the expense and advances the next due date using your weekly, monthly, quarterly or yearly cycle.",
  },
  {
    q: "How do I move to another computer?",
    a: "Export an encrypted portable backup, transfer it safely, then import it into Acctx on the new computer.",
  },
  {
    q: "Is it free on every desktop platform?",
    a: "Yes. Acctx is free and open source on Windows, macOS and Linux, with no subscription.",
  },
  {
    q: "What if I forget my Master PIN?",
    a: "Pair the optional AcctxM Android companion in advance. It generates offline recovery codes; there is no email reset service.",
  },
  {
    q: "Does AcctxM need internet?",
    a: "No. After pairing, it generates time-based recovery codes offline and can store multiple paired vaults.",
  },
];
