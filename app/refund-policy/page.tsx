import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Refund Policy — LocalBankPDF",
  description: "Clear 14-day refund policy for LocalBankPDF one-time statement credit packs.",
  alternates: { canonical: "/refund-policy" },
  openGraph: {
    title: "Refund Policy — LocalBankPDF",
    description: "14-day refund policy for LocalBankPDF one-time credit packs.",
    url: "/refund-policy",
    images: [{ url: "/og/refund-policy.png", width: 1200, height: 630, alt: "LocalBankPDF Refund Policy" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/refund-policy.png"] },
};

export default function RefundPolicyPage() {
  return (
    <div className="lb-container lb-section">
      <h1 className="lb-h1">Refund Policy</h1>
      <p className="lb-lead">Effective Date: December 2026 · Operator: {SITE_CONFIG.brandName}</p>

      <figure className="lb-visual-frame">
        <img src="/og/refund-policy.png" alt="LocalBankPDF 14-day refund policy for unused credit packs" width={1200} height={630} />
      </figure>

      <div className="lb-card" style={{ display: "grid", gap: 16 }}>
        <section>
          <h2>1. Try Locally Before Purchasing</h2>
          <p>
            Every converter on {SITE_CONFIG.brandName} allows you to parse your local bank
            statement PDF and export up to 15 rows free so you can confirm compatibility with
            your bank and accounting software before buying credits.
          </p>
        </section>
        <section>
          <h2>2. 14-Day Refund Window</h2>
          <p>
            Unused one-time credit packs are eligible for a full refund within 14 days of purchase.
            If a parsing defect prevented you from converting a supported text-based PDF statement,
            we will refund your pack even if credits were consumed during the attempt.
          </p>
        </section>
        <section>
          <h2>3. How to Request a Refund</h2>
          <p>
            Email <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a> with
            your order reference ID. Approved refunds are issued to your original payment method
            within 5 business days.
          </p>
        </section>
      </div>
    </div>
  );
}
