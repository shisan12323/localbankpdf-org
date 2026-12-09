import type { Metadata } from "next";
import { PricingPacksClient } from "@/components/PricingPacksClient";

export const metadata: Metadata = {
  title: "One-Time Credit Packs — LocalBankPDF Pricing",
  description:
    "Pay once for LocalBankPDF statement page credits with zero recurring subscriptions. Export unlimited rows to Excel, CSV, DATEV EXTF, MT940, FEC, QuickBooks, Xero, freee, Yayoi, and OFX.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "One-Time Credit Packs — LocalBankPDF Pricing",
    description: "Starter ($9 / 50 pages), Bookkeeper ($24 / 200 pages), and CPA Firm ($59 / 750 pages). Credits never expire.",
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
      <div className="lb-eyebrow">One-Time Credit Packs · Zero Subscriptions · Credits Never Expire</div>
      <h1 className="lb-h1">Simple One-Time Page Packs for Local Bank Statement Conversion</h1>
      <p className="lb-lead">
        Export your first 15 rows on any statement free with zero sign-up. Purchase a one-time
        credit pack only when you need unlimited rows, multi-file batch PDFs, or encrypted Vault Library archiving.
      </p>

      <PricingPacksClient />

      <figure className="lb-visual-frame" style={{ marginTop: 32 }}>
        <img
          src="/og/pricing.png"
          alt="LocalBankPDF one-time credit packs comparison: Starter 50 pages, Bookkeeper 200 pages, CPA Firm 750 pages"
          width={1200}
          height={630}
        />
        <figcaption className="lb-visual-caption">
          Every credit pack includes all 10 accounting export formats, multi-region auto-detection, and running-balance verification.
        </figcaption>
      </figure>
    </div>
  );
}
