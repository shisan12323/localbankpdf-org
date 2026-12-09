export const SITE_CONFIG = {
  brandName: "LocalBankPDF",
  domain: "localbankpdf.org",
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || "https://localbankpdf.org",
  contactEmail: "support@localbankpdf.org",
  siteKey: "localbankpdf",
  freeRowLimit: 15,
  welcomeCredits: 10,
} as const;

export interface CreditPack {
  id: "starter_50" | "bookkeeper_200" | "cpa_750";
  name: string;
  pages: number;
  priceUsd: number;
  priceCents: number;
  badge?: string;
  summary: string;
  features: string[];
}

export const CREDIT_PACKS: CreditPack[] = [
  {
    id: "starter_50",
    name: "Starter Pack",
    pages: 50,
    priceUsd: 9,
    priceCents: 900,
    summary: "One-time pack for freelancers and quarterly reconciliations.",
    features: [
      "50 full-length statement pages (unlimited rows per page)",
      "All 10 accounting exports: Excel, CSV, DATEV, MT940, FEC, QuickBooks, Xero, freee, Yayoi, OFX",
      "Running-balance math verification on every transaction row",
      "Credits never expire — zero recurring subscription",
    ],
  },
  {
    id: "bookkeeper_200",
    name: "Bookkeeper Pack",
    pages: 200,
    priceUsd: 24,
    priceCents: 2400,
    badge: "Most Popular",
    summary: "Built for independent bookkeepers handling monthly multi-bank statements.",
    features: [
      "200 full-length statement pages across unlimited bank accounts",
      "Multi-file batch PDF parsing directly in your local browser",
      "Auto-detection for EU, US, UK, JP, and BR date and decimal rules",
      "Optional encrypted R2 export archive metadata in your library",
    ],
  },
  {
    id: "cpa_750",
    name: "CPA Firm Pack",
    pages: 750,
    priceUsd: 59,
    priceCents: 5900,
    badge: "Best Value",
    summary: "High-volume credit pool for accounting practices and tax season.",
    features: [
      "750 full-length statement pages ($0.078 per page)",
      "Priority batch processing for multi-year tax audits",
      "Strict DSGVO / GDPR zero-upload architecture for client confidentiality",
      "Full DATEV EXTF, SWIFT MT940, French FEC, and QBO compliance",
    ],
  },
];

export function getCreditPack(packId: string): CreditPack | undefined {
  return CREDIT_PACKS.find((p) => p.id === packId);
}
