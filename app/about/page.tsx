import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About & Zero-Upload Security Architecture — LocalBankPDF",
  description:
    "How LocalBankPDF parses bank statement PDFs 100% locally inside your browser for DSGVO, GDPR, and LGPD compliance without uploading client financial files.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About & Zero-Upload Security — LocalBankPDF",
    description: "Zero-upload in-browser bank statement PDF parsing and running-balance math verification.",
    url: "/about",
    images: [{ url: "/og/about.png", width: 1200, height: 630, alt: "LocalBankPDF Security Architecture" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/about.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="lb-container lb-section">
      <div className="lb-eyebrow">Local-First Financial Engineering · DSGVO / GDPR / LGPD</div>
      <h1 className="lb-h1">About {SITE_CONFIG.brandName} &amp; Zero-Upload Security</h1>
      <p className="lb-lead">
        {SITE_CONFIG.brandName} was engineered for accountants, bookkeepers, and founders who
        refuse to upload confidential bank statements to third-party cloud servers just to build
        a spreadsheet or accounting import file.
      </p>

      <figure className="lb-visual-frame">
        <img
          src="/og/about.png"
          alt="LocalBankPDF client-side zero-upload browser security architecture"
          width={1200}
          height={630}
        />
        <figcaption className="lb-visual-caption">
          Zero-upload guarantee: PDF binary bytes remain exclusively in local browser memory.
        </figcaption>
      </figure>

      <div className="lb-grid-2" style={{ marginTop: 24 }}>
        <article className="lb-card">
          <h2>100% Client-Side PDF Coordinate Engine</h2>
          <p>
            When you drop a PDF statement into {SITE_CONFIG.brandName}, our browser engine reads
            text coordinates directly on your machine. You can inspect your browser Network tab
            and verify that 0 bytes of your PDF are transmitted to any server.
          </p>
        </article>
        <article className="lb-card">
          <h2>Deterministic Running-Balance Verification</h2>
          <p>
            Accounting software rejects or corrupts ledgers when even a single row is misread.
            Our engine validates opening balance + credits − debits against the printed closing
            balance and highlights any non-zero row delta immediately.
          </p>
        </article>
        <article className="lb-card">
          <h2>Global Accounting Format Coverage</h2>
          <p>
            Export natively to Excel (.xlsx), UTF-8 BOM CSV, QuickBooks CSV &amp; QBO, Xero Bank
            CSV, German DATEV EXTF Buchungsstapel, SWIFT MT940 (.sta), French DGFiP FEC, Japanese
            freee &amp; Yayoi CSV, and OFX 2.2.
          </p>
        </article>
        <article className="lb-card">
          <h2>Transparent Contact &amp; Support</h2>
          <p>
            Have a question about a specific bank statement layout or accounting schema? Email{" "}
            <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a> or
            visit our <Link href="/contact">Contact page</Link>.
          </p>
        </article>
      </div>
    </div>
  );
}
