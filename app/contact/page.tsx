import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Support — LocalBankPDF",
  description: "Contact LocalBankPDF support for bank layout presets, accounting export questions, or credit pack billing.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Support — LocalBankPDF",
    description: "Direct email support for LocalBankPDF accounting exports and billing.",
    url: "/contact",
    images: [{ url: "/og/contact.png", width: 1200, height: 630, alt: "Contact LocalBankPDF Support" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og/contact.png"],
  },
};

export default function ContactPage() {
  return (
    <div className="lb-container lb-section">
      <h1 className="lb-h1">Contact {SITE_CONFIG.brandName}</h1>
      <p className="lb-lead">
        Reach our engineering and billing desk directly for bank preset requests, DATEV/FEC/QBO
        formatting assistance, or credit pack receipts.
      </p>

      <figure className="lb-visual-frame">
        <img src="/og/contact.png" alt="LocalBankPDF support desk contact information" width={1200} height={630} />
      </figure>

      <div className="lb-grid-2">
        <div className="lb-card">
          <h2>Direct Email Support</h2>
          <p>
            Email us at <a href={`mailto:${SITE_CONFIG.contactEmail}`}>{SITE_CONFIG.contactEmail}</a>.
            We respond to all technical and billing inquiries within 1 business day.
          </p>
        </div>
        <div className="lb-card">
          <h2>Privacy Reminder for Support Requests</h2>
          <p>
            Please redact account numbers and personal names before sharing any sample statement
            layout. Never email unredacted confidential client PDFs.
          </p>
        </div>
      </div>
    </div>
  );
}
