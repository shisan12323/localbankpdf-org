import type { Metadata } from "next";
import Link from "next/link";
import { CONVERTER_PRESETS, getPresetsByCategory } from "@/lib/converter-presets";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Bank Statement PDF to Excel Converters | ${SITE_CONFIG.brandName}`,
  description:
    "Browse all zero-upload browser bank statement PDF converters: DATEV EXTF, MT940, French FEC, Japan freee & Yayoi CSV, QuickBooks QBO, Xero, and OFX.",
  alternates: { canonical: "/converters" },
  openGraph: {
    title: `Bank Statement PDF to Excel Converters | ${SITE_CONFIG.brandName}`,
    description: "Browse all zero-upload browser bank statement PDF converters for Excel, QuickBooks, Xero, DATEV, FEC, MT940, Tally XML, and OFX.",
    url: "/converters",
    images: [{ url: "/og/converters-catalog.png", width: 1200, height: 630, alt: "LocalBankPDF Converter Directory" }],
  },
};

export default function ConvertersCatalogPage() {
  const grouped = getPresetsByCategory();
  const categories = Object.keys(grouped) as (keyof typeof grouped)[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${SITE_CONFIG.brandName} Bank & Accounting Converter Directory`,
    url: `${SITE_CONFIG.baseUrl}/converters`,
    numberOfItems: CONVERTER_PRESETS.length,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="lb-hero-band">
        <div className="lb-container">
          <section className="lb-hero">
            <nav className="lb-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Converters</span>
            </nav>
            <h1 className="lb-h1">Bank &amp; Accounting Format Converters</h1>
            <p className="lb-lead">
              Select a bank layout or accounting software format to launch the 100% browser-local PDF converter with regional decimal rules and balance checks pre-configured.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {categories.map((cat) => (
                <a
                  key={cat}
                  href={`#cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                  className="lb-btn-secondary"
                  style={{ minHeight: 38, padding: "0 14px", fontSize: 13 }}
                >
                  {cat}
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className="lb-container">
        <section className="lb-section" style={{ display: "grid", gap: 44 }}>
          {categories.map((cat) => (
            <div key={cat} id={`cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <span className="lb-eyebrow-label">{cat}</span>
              <h2 className="lb-section-title">{cat}</h2>
              <div className="lb-preset-grid" style={{ marginTop: 14 }}>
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
        </section>
      </div>
    </>
  );
}
