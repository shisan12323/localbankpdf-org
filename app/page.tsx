import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BankConverterStudio } from "@/components/BankConverterStudio";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { CONVERTER_PRESETS } from "@/lib/converter-presets";
import { getLocaleCopy, LOCALE_HREFLANG_MAP } from "@/lib/i18n";
import { CREDIT_PACKS, SITE_CONFIG } from "@/lib/site-config";

const copy = getLocaleCopy("en");

const FEATURED_SLUGS = [
  "bank-statement-pdf-to-excel",
  "pdf-to-datev-extf-converter",
  "pdf-to-mt940-sta-converter",
  "pdf-to-french-fec-converter",
  "pdf-to-freee-yayoi-csv",
  "pdf-to-ofx-brazil-converter",
  "sparkasse-kontoauszug-pdf-to-datev",
  "chase-bank-statement-pdf-to-excel",
];

const HOME_FAQS = [
  {
    q: "Are my bank statement PDFs ever uploaded to a remote server?",
    a: "Never. LocalBankPDF parses PDF coordinates, normalizes European and US decimal formats, verifies running balances, and builds Excel/CSV/DATEV/MT940/FEC/QBO files 100% inside your browser tab memory.",
  },
  {
    q: "How does the automated running-balance audit work?",
    a: "For every parsed transaction row, our engine checks Previous Balance + Credit − Debit against the printed statement balance and flags any discrepancy before you import into your accounting software.",
  },
  {
    q: "Which accounting software export formats are supported?",
    a: "Export native Excel (.xlsx), clean UTF-8 CSV, German DATEV EXTF (SKR03/SKR04), SWIFT MT940 (.sta), French FEC accounting ledgers, Japan freee & Yayoi CSV, QuickBooks QBO, Xero CSV, and OFX 2.2.",
  },
  {
    q: "Does AI Smart Mode send my IBANs or account numbers to an LLM?",
    a: "No. With Redaction Shield enabled, LocalBankPDF masks all IBANs, BICs, account numbers, card digits, and emails locally before sending only sanitized merchant strings for chart-of-accounts tagging—or switch to 100% Offline Mode for zero network calls.",
  },
  {
    q: "Can I handle European comma decimals (1.234,56) and US period decimals (1,234.56)?",
    a: "Yes. Auto-detection recognizes German, French, Brazilian, Japanese, UK, and US number and date formats automatically, and you can override regional parsing rules anytime.",
  },
  {
    q: "How does pricing work for multi-page or batch bank statements?",
    a: "Preview the full Δ 0.00 balance audit and test a free 3-row sample export with zero signup. Unlock unlimited full-statement and multi-file batch exports using permanent one-time credit packs starting at $19 for 100 pages (7-day money-back guarantee).",
  },
];

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  alternates: {
    canonical: "/",
    languages: LOCALE_HREFLANG_MAP,
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    url: "/",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: copy.h1 }],
  },
  twitter: {
    card: "summary_large_image",
    title: copy.metaTitle,
    description: copy.metaDescription,
    images: ["/og/home.png"],
  },
};

export default function HomePage() {
  const featured = FEATURED_SLUGS.map((slug) => CONVERTER_PRESETS.find((p) => p.slug === slug)).filter(
    (p): p is (typeof CONVERTER_PRESETS)[number] => Boolean(p)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: SITE_CONFIG.brandName,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web Browser (100% Local Client-Side)",
        url: SITE_CONFIG.baseUrl,
        description: copy.metaDescription,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Above the Fold: Compact SaaS Hero + Accounting Compatibility Bar + Instant Dropzone */}
      <div className="lb-hero-band">
        <div className="lb-container">
          <section className="lb-hero beh-hero-tight">
            <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 14px" }}>
              <div className="beh-hero-pill">
                <span>⚡ 0 Bytes Uploaded (Native PDFs) + Built-In Vision OCR · One-Time From $19 (100 Pages Forever)</span>
              </div>
              <h1 className="lb-h1" style={{ margin: "0 auto 8px" }}>Local Bank PDF to Excel, DATEV &amp; QBO</h1>
              <p className="lb-lead" style={{ margin: "0 auto 12px" }}>
                Drop any native or scanned bank statement PDF for automated Δ 0.00 running-balance verification and 14 accounting formats.
              </p>
              <div className="beh-eco-strip" aria-label="Supported accounting software and compliance standards">
                <span>Excel .XLSX</span>
                <span>QuickBooks QBO</span>
                <span>Xero CSV</span>
                <span>DATEV EXTF</span>
                <span>French FEC</span>
                <span>HMRC MTD</span>
                <span>7-Day 100% Guarantee</span>
              </div>
            </div>
            <BankConverterStudio
              presetSlug="bank-statement-pdf-to-excel"
              initialRegion="auto"
              initialFormat="xlsx"
              labels={{
                zeroUploadBadge: copy.zeroUploadBadge,
                dropzoneTitle: copy.dropzoneTitle,
                dropzoneHint: copy.dropzoneHint,
                uploadTabLabel: copy.uploadTabLabel,
                pasteTabLabel: copy.pasteTabLabel,
                sampleHeading: copy.sampleHeading,
                reconciledLabel: copy.reconciledLabel,
                discrepancyLabel: copy.discrepancyLabel,
                exportButton: copy.exportButton,
                freeTierNote: copy.freeTierNote,
              }}
            />
          </section>
        </div>
      </div>

      <div className="lb-container">
        <SaasConversionShowcase />

        {/* H2 #1: Curated Flagship Bank & Accounting Presets */}
        <section id="converters" className="lb-section">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", marginBottom: 22 }}>
            <div>
              <span className="lb-eyebrow-label">Flagship Converters</span>
              <h2 className="lb-section-title" style={{ marginBottom: 6 }}>Popular Bank Statement &amp; Accounting Converters</h2>
              <p style={{ margin: 0, color: "var(--lb-ink-muted)", maxWidth: 640 }}>
                Launch pre-configured regional rules for major banks and accounting ledgers—or browse our complete expanding catalog.
              </p>
            </div>
            <Link href="/converters" className="lb-btn-secondary">
              <span>Browse All Converters</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="lb-preset-grid">
            {featured.map((preset) => (
              <Link key={preset.slug} href={`/converters/${preset.slug}`} className="lb-preset-link">
                <strong>{preset.bankName} → {preset.defaultFormat.replace("_", " ").toUpperCase()}</strong>
                <span className="lb-preset-meta">
                  {preset.country} · {preset.currency} · {preset.region.toUpperCase()} rules
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* H2 #2: Zero-Upload Client-Side Architecture */}
        <section className="lb-section">
          <span className="lb-eyebrow-label">Privacy-By-Design</span>
          <h2 className="lb-section-title">How 100% Browser-Local Bank PDF Parsing Protects Client Data</h2>
          <p className="lb-lead">
            Traditional online bank converters upload raw financial statements to third-party servers. LocalBankPDF executes pdfjs-dist extraction entirely inside your browser tab so sensitive IBANs and balances never leave your machine.
          </p>
          <figure className="lb-visual-frame">
            <img
              src="/og/home.png"
              alt="LocalBankPDF zero-upload local bank statement PDF parser and running-balance ledger diagram"
              width={1200}
              height={630}
            />
            <figcaption className="lb-visual-caption">
              LocalBankPDF Architecture: PDF coordinate extraction, multi-region decimal normalization, and running-balance reconciliation run 100% inside your browser tab.
            </figcaption>
          </figure>
        </section>

        {/* H2 #3: Supported Global Accounting Formats */}
        <section className="lb-section">
          <span className="lb-eyebrow-label">Accounting Exports</span>
          <h2 className="lb-section-title">Supported Bookkeeping &amp; ERP Export Formats</h2>
          <div className="lb-grid-2" style={{ marginTop: 18 }}>
            {copy.sections.map((sec) => (
              <article key={sec.heading} className="lb-card">
                <h3>{sec.heading}</h3>
                <p>{sec.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* H2 #4: 3-Step Reconciliation Workflow */}
        <section className="lb-section">
          <span className="lb-eyebrow-label">Workflow</span>
          <h2 className="lb-section-title">Convert &amp; Reconcile Any Bank Statement PDF in 3 Steps</h2>
          <div className="lb-grid-3" style={{ marginTop: 18 }}>
            {[
              { step: "STEP 01", title: "Drop Bank PDF Locally", body: "Select single or batch PDF statements. Extraction happens immediately in local RAM with 0 bytes transmitted." },
              { step: "STEP 02", title: "Verify Running-Balance Math", body: "Every debit, credit, and balance row is mathematically reconciled against opening and closing totals with instant green/amber audit badges." },
              { step: "STEP 03", title: "Export to Your Ledger Format", body: "Download clean Excel, CSV, DATEV EXTF, MT940, FEC, freee, Yayoi, QuickBooks QBO, Xero, or OFX ready for direct import." },
            ].map((s) => (
              <div key={s.step} className="lb-card">
                <span className="lb-badge-ok" style={{ marginBottom: 10 }}>{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #5: AI Smart Mode vs 100% Offline Mode */}
        <section className="lb-section">
          <span className="lb-eyebrow-label">Dual-Mode Engine</span>
          <h2 className="lb-section-title">Redacted AI Bookkeeping vs. 100% Offline Mode</h2>
          <div className="lb-grid-2" style={{ marginTop: 18 }}>
            <div className="lb-card">
              <span className="lb-badge-ok" style={{ marginBottom: 10 }}>AI SMART MODE</span>
              <h3>Privacy-Redacted Account Categorization</h3>
              <p>
                Local Redaction Shield strips IBANs, account IDs, and emails in your browser before automatically mapping merchant rows to DATEV SKR03/SKR04, QuickBooks, Xero, or Japan freee categories.
              </p>
            </div>
            <div className="lb-card">
              <span className="lb-badge-ok" style={{ marginBottom: 10 }}>100% OFFLINE MODE</span>
              <h3>Zero-Network Air-Gapped Conversion</h3>
              <p>
                Need absolute DSGVO / GDPR air-gapped processing for Steuerberater or corporate audit teams? Stay in 100% Offline Mode—zero outbound API requests ever occur.
              </p>
            </div>
          </div>
        </section>

        {/* H2 #6: DSGVO / GDPR & Tax-Advisor Compliance */}
        <section className="lb-section">
          <span className="lb-eyebrow-label">Compliance</span>
          <h2 className="lb-section-title">Built for Bookkeepers, Steuerberater &amp; Finance Teams</h2>
          <div className="lb-grid-3" style={{ marginTop: 18 }}>
            <div className="lb-card">
              <h3>DSGVO Art. 25 Privacy-by-Design</h3>
              <p>No PDF storage, no server-side OCR logs, and no data-processing agreement friction when handling client bank statements.</p>
            </div>
            <div className="lb-card">
              <h3>Multi-Locale Decimal Normalization</h3>
              <p>Accurately converts European 1.234,56 €, US $1,234.56, and Japanese ¥12,340 conventions without Excel scientific-notation corruption.</p>
            </div>
            <div className="lb-card">
              <h3>Batch Multi-Month Statements</h3>
              <p>Combine 12 monthly bank statement PDFs into one continuous reconciled Excel workbook or DATEV EXTF ledger in seconds.</p>
            </div>
          </div>
        </section>

        {/* H2 #7: One-Time Page Credit Packs */}
        <section className="lb-section">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", marginBottom: 18 }}>
            <div>
              <span className="lb-eyebrow-label">Pricing</span>
              <h2 className="lb-section-title" style={{ marginBottom: 6 }}>One-Time Credit Packs — Pay Only for Pages Exported</h2>
              <p style={{ margin: 0, color: "var(--lb-ink-muted)" }}>
                Free 3-row sample export on every statement. Permanent one-time credit packs never expire.
              </p>
            </div>
            <Link href="/pricing" className="lb-btn-primary">
              <span>View Credit Packs</span>
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="lb-grid-3">
            {CREDIT_PACKS.map((pack) => (
              <div key={pack.id} className="lb-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <h3 style={{ margin: 0 }}>{pack.name}</h3>
                  {pack.badge && <span className="lb-badge-ok">{pack.badge}</span>}
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "var(--lb-font-display)", letterSpacing: "-0.03em", marginBottom: 10 }}>
                  ${pack.priceUsd} <span style={{ fontSize: 13.5, fontWeight: 500, color: "var(--lb-ink-muted)" }}>/ {pack.pages} credits</span>
                </div>
                <ul className="lb-check-list">
                  <li style={{ display: "flex", gap: 6, alignItems: "center" }}><Check size={14} style={{ color: "var(--lb-emerald)" }} /><span>All accounting formats included</span></li>
                  <li style={{ display: "flex", gap: 6, alignItems: "center" }}><Check size={14} style={{ color: "var(--lb-emerald)" }} /><span>Credits never expire</span></li>
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* H2 #8: Frequently Asked Questions */}
        <section className="lb-section">
          <span className="lb-eyebrow-label">FAQ</span>
          <h2 className="lb-section-title">Frequently Asked Questions</h2>
          <div className="lb-faq-list" style={{ marginTop: 18 }}>
            {HOME_FAQS.map((item) => (
              <div key={item.q} className="lb-faq-item">
                <h3 className="lb-faq-q">{item.q}</h3>
                <p className="lb-faq-a">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
