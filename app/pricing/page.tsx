import type { Metadata } from "next";
import { PricingPacksClient } from "@/components/PricingPacksClient";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";

export const metadata: Metadata = {
  title: "One-Time Credit Packs — LocalBankPDF Pricing",
  description:
    "Pay once from $19 for 100 LocalBankPDF statement pages with zero recurring subscriptions. Export unlimited rows to Excel, CSV, DATEV EXTF, MT940, FEC, QuickBooks, Xero, Tally, HMRC MTD, and OFX.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "One-Time Credit Packs — LocalBankPDF Pricing",
    description: "Starter ($19 / 100 pages), Bookkeeper ($39 / 400 pages), and CPA Firm ($89 / 1,500 pages). Credits never expire. 7-day money-back guarantee.",
    url: "/pricing",
    images: [{ url: "/og/pricing.png", width: 1200, height: 630, alt: "LocalBankPDF Credit Packs" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/pricing.png"],
  },
};

export default function PricingPage() {
  return (
    <div className="lb-container lb-section">
      <div className="lb-eyebrow">One-Time Buyout · Zero Subscriptions · 7-Day Money-Back Guarantee</div>
      <h1 className="lb-h1">Simple One-Time Page Packs for Local Bank Statement Conversion</h1>
      <p className="lb-lead">
        Verify the full Δ 0.00 running-balance audit and download a 3-row sample export free with zero sign-up.
        Unlock unlimited rows, Vision OCR for scanned PDFs, and multi-file batch exports with permanent page packs.
      </p>

      <PricingPacksClient />

      <SaasConversionShowcase />

      <figure className="lb-visual-frame" style={{ marginTop: 32 }}>
        <img
          src="/og/pricing.png"
          alt="LocalBankPDF one-time credit packs comparison: Starter $19 (100 pages), Bookkeeper $39 (400 pages), CPA Firm $89 (1,500 pages)"
          width={1200}
          height={630}
        />
        <figcaption className="lb-visual-caption">
          Every credit pack includes all 14 accounting export formats, Scanned-PDF Vision OCR, and Δ 0.00 running-balance verification.
        </figcaption>
      </figure>
    </div>
  );
}
