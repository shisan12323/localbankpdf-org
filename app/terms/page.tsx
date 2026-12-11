import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service — LocalBankPDF",
  description: "Terms of Service governing use of LocalBankPDF local bank statement converters and one-time credit packs.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service — LocalBankPDF",
    description: "Terms of Service for LocalBankPDF.",
    url: "/terms",
    images: [{ url: "/og/terms.png", width: 1200, height: 630, alt: "LocalBankPDF Terms of Service" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/terms.png"] },
};

export default function TermsPage() {
  return (
    <div className="lb-container lb-section">
      <h1 className="lb-h1">Terms of Service</h1>
      <p className="lb-lead">Effective Date: December 2026 · Operator: {SITE_CONFIG.brandName} ({SITE_CONFIG.domain})</p>

      <figure className="lb-visual-frame">
        <img src="/og/terms.png" alt="LocalBankPDF Terms of Service overview" width={1200} height={630} />
      </figure>

      <div className="lb-card" style={{ display: "grid", gap: 16 }}>
        <section>
          <h2>1. Service Scope</h2>
          <p>
            {SITE_CONFIG.brandName} provides browser-based tools to extract and format bank
            statement tables into accounting files (Excel, CSV, QuickBooks, Xero, DATEV EXTF,
            MT940, FEC, freee, Yayoi, and OFX 2.2).
          </p>
        </section>
        <section>
          <h2>2. Accounting Verification Responsibility</h2>
          <p>
            While {SITE_CONFIG.brandName} includes an automated running-balance verification
            engine, you are responsible for reviewing exported ledgers before filing tax returns
            or submitting statutory reports to tax authorities.
          </p>
        </section>
        <section>
          <h2>3. One-Time Credit Packs</h2>
          <p>
            Free usage allows verifying the full running-balance audit and exporting a 3-row sample per statement.
            Purchased page credits never expire and are deducted only when unlocking full-length statements exceeding 3 rows.
          </p>
        </section>
        <section>
          <h2>4. Contact</h2>
          <p>
            Questions regarding these terms may be sent to{" "}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
