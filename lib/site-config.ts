export const SITE_CONFIG = {
  brandName: "LocalBankPDF",
  domain: "localbankpdf.org",
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || "https://localbankpdf.org",
  contactEmail: "support@localbankpdf.org",
  siteKey: "localbankpdf",
  freeRowLimit: 3,
  welcomeCredits: 0,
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
    pages: 100,
    priceUsd: 19,
    priceCents: 1900,
    summary: "One-time buyout for freelancers, small businesses, and quarterly tax reconciliations.",
    features: [
      "100 full-length statement pages ($0.19/page · never expires)",
      "All 14 accounting formats: Excel, CSV, DATEV, MT940, FEC, QBO, Xero, QIF, IIF, Tally, HMRC MTD, Schedule C, freee, OFX",
      "Running-balance Δ 0.00 math verification + Scanned-PDF Vision OCR",
      "7-Day 100% Money-Back Guarantee — zero recurring subscription",
    ],
  },
  {
    id: "bookkeeper_200",
    name: "Bookkeeper Pack",
    pages: 400,
    priceUsd: 39,
    priceCents: 3900,
    badge: "Most Popular",
    summary: "Built for bookkeepers & controllers reconciling multi-bank client statements every month.",
    features: [
      "400 full-length statement pages ($0.097/page · never expires)",
      "Multi-file batch PDF parsing & Vision OCR for scanned statements",
      "Auto-detection for EU, US, UK, JP, BR, and multi-currency ledgers",
      "Zero-upload local browser privacy architecture (GDPR / CCPA / LGPD)",
    ],
  },
  {
    id: "cpa_750",
    name: "CPA Firm Pack",
    pages: 1500,
    priceUsd: 89,
    priceCents: 8900,
    badge: "Best Value",
    summary: "High-volume permanent page pool for CPA firms, Steuerberater, and year-end tax audits.",
    features: [
      "1,500 full-length statement pages ($0.059/page · permanent)",
      "Multi-year tax audit batching with Δ 0.00 reconciliation proof",
      "Full DATEV EXTF, SWIFT MT940, French FEC, HMRC MTD & QBO/IIF",
      "Commercial accounting practice license — zero monthly renewal",
    ],
  },
];

export function getCreditPack(packId: string): CreditPack | undefined {
  return CREDIT_PACKS.find((p) => p.id === packId);
}
