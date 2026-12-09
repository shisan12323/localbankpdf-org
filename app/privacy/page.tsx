import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy — LocalBankPDF",
  description: "LocalBankPDF Privacy Policy detailing zero-upload local PDF parsing, DSGVO/GDPR alignment, account sessions, and opt-in R2 archiving.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy — LocalBankPDF",
    description: "Zero-upload local browser processing policy for LocalBankPDF.",
    url: "/privacy",
    images: [{ url: "/og/privacy.png", width: 1200, height: 630, alt: "LocalBankPDF Privacy Policy" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/privacy.png"] },
};

export default function PrivacyPage() {
  return (
    <div className="lb-container lb-section">
      <h1 className="lb-h1">Privacy Policy</h1>
      <p className="lb-lead">Effective Date: December 2026 · Operator: {SITE_CONFIG.brandName} ({SITE_CONFIG.domain})</p>

      <figure className="lb-visual-frame">
        <img src="/og/privacy.png" alt="LocalBankPDF Privacy Policy and DSGVO/GDPR data minimization overview" width={1200} height={630} />
      </figure>

      <div className="lb-card" style={{ display: "grid", gap: 16 }}>
        <section>
          <h2>1. Zero-Upload Local Bank Statement Processing</h2>
          <p>
            {SITE_CONFIG.brandName} parses uploaded PDF bank statements and pasted ledger text
            exclusively inside your local web browser. By default, 0 bytes of your raw PDF files
            or transaction descriptions are transmitted to or stored on {SITE_CONFIG.brandName} servers.
          </p>
        </section>
        <section>
          <h2>2. Account, Credit Ledger &amp; Optional Archive Data</h2>
          <p>
            If you create an account or start a Guest Vault, we store only your account identifier,
            hashed password (PBKDF2-SHA256), optional email address, credit balance, and order
            references in Cloudflare D1. Exported accounting files are stored in Cloudflare R2
            only when you explicitly enable the opt-in archive checkbox.
          </p>
        </section>
        <section>
          <h2>3. Payment Processing</h2>
          <p>
            One-time credit pack payments are processed via our checkout partner. {SITE_CONFIG.brandName} never
            collects or stores full payment card numbers on its servers.
          </p>
        </section>
        <section>
          <h2>4. DSGVO / GDPR / LGPD Rights &amp; Deletion</h2>
          <p>
            You may request export or permanent deletion of your account record and any opted-in
            R2 archive files at any time by emailing{" "}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
