import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { BankConverterStudio } from "@/components/BankConverterStudio";
import { getPresetsByCategory } from "@/lib/converter-presets";
import { getLocaleCopy } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/site-config";

const copy = getLocaleCopy("en");

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      de: "/de",
      fr: "/fr",
      ja: "/ja",
      es: "/es",
      pt: "/pt",
    },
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
  const grouped = getPresetsByCategory();
  const categories = Object.keys(grouped) as (keyof typeof grouped)[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_CONFIG.brandName,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web Browser (100% Local Client-Side)",
    url: SITE_CONFIG.baseUrl,
    description: copy.metaDescription,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div className="lb-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="lb-hero">
        <div className="lb-eyebrow">
          <ShieldCheck size={15} />
          <span>{copy.eyebrow}</span>
        </div>
        <h1 className="lb-h1">{copy.h1}</h1>
        <p className="lb-lead">{copy.subtitle}</p>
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

      <figure className="lb-visual-frame">
        <img
          src="/og/home.png"
          alt="LocalBankPDF zero-upload local bank statement PDF parser and running-balance ledger diagram"
          width={1200}
          height={630}
        />
        <figcaption className="lb-visual-caption">
          LocalBankPDF Architecture: PDF coordinate extraction, multi-region decimal normalization, and running-balance verification run 100% inside your browser tab.
        </figcaption>
      </figure>

      <section className="lb-section">
        <div className="lb-grid-2">
          {copy.sections.map((sec) => (
            <article key={sec.heading} className="lb-card">
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="converters" className="lb-section">
        <h2 className="lb-section-title">28 Bank &amp; Accounting Format Converters</h2>
        <p className="lb-lead" style={{ marginBottom: 22 }}>
          Select a bank or accounting preset below to launch the local workbench with regional decimal rules, date formats, and accounting headers pre-configured.
        </p>

        <div style={{ display: "grid", gap: 28 }}>
          {categories.map((cat) => (
            <div key={cat}>
              <h3 style={{ margin: "0 0 12px", fontSize: 18, fontWeight: 800, color: "var(--lb-emerald-dark)" }}>
                {cat}
              </h3>
              <div className="lb-preset-grid">
                {grouped[cat].map((preset) => (
                  <Link
                    key={preset.slug}
                    href={`/converters/${preset.slug}`}
                    className="lb-preset-link"
                  >
                    <strong>{preset.bankName} → {preset.defaultFormat.replace("_", " ").toUpperCase()}</strong>
                    <span className="lb-preset-meta">
                      {preset.country} · {preset.currency} · {preset.region.toUpperCase()} rules
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
