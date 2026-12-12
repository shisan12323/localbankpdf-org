import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { BankConverterStudio } from "@/components/BankConverterStudio";
import { DirectCheckoutButton } from "@/components/PricingPacksClient";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { CONVERTER_PRESETS } from "@/lib/converter-presets";
import {
  EU_CONVERTER_HREFLANG_MAP,
  EU_LOCALIZED_CONVERTERS,
  getEuLocalizedConverter,
} from "@/lib/eu-localized-converters";
import { getLocaleCopy } from "@/lib/i18n";
import { CREDIT_PACKS, SITE_CONFIG } from "@/lib/site-config";

export function generateStaticParams() {
  return EU_LOCALIZED_CONVERTERS.map((item) => ({
    locale: item.locale,
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const item = getEuLocalizedConverter(locale, slug);
  if (!item) return {};

  const canonicalPath = `/${item.locale}/${item.slug}`;

  return {
    title: item.title,
    description: item.metaDescription,
    alternates: {
      canonical: canonicalPath,
      languages: EU_CONVERTER_HREFLANG_MAP,
    },
    openGraph: {
      title: item.title,
      description: item.metaDescription,
      url: canonicalPath,
      locale: item.htmlLang,
      images: [
        {
          url: item.ogImage,
          width: 1200,
          height: 630,
          alt: item.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.metaDescription,
      images: [item.ogImage],
    },
  };
}

export default async function EuLocalizedConverterPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const item = getEuLocalizedConverter(locale, slug);
  if (!item) notFound();

  const localeCopy = getLocaleCopy(item.locale);
  const variant = item.layoutVariant;
  const pageUrl = `${SITE_CONFIG.baseUrl}/${item.locale}/${item.slug}`;
  const localeHomeUrl = `${SITE_CONFIG.baseUrl}/${item.locale}`;

  const otherEuPages = EU_LOCALIZED_CONVERTERS.filter((x) => x.locale !== item.locale);
  const globalPresets = CONVERTER_PRESETS.filter((p) => p.region === "eu").slice(0, 6);

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: `${item.breadcrumbs.current} — ${SITE_CONFIG.brandName}`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web Browser (100% Local Client-Side)",
        inLanguage: item.htmlLang,
        url: pageUrl,
        image: `${SITE_CONFIG.baseUrl}${item.ogImage}`,
        description: item.metaDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: item.currency,
        },
      },
      {
        "@type": "HowTo",
        name: item.stepsHeading,
        inLanguage: item.htmlLang,
        step: item.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.detail,
        })),
      },
      {
        "@type": "BreadcrumbList",
        inLanguage: item.htmlLang,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: item.breadcrumbs.home, item: SITE_CONFIG.baseUrl },
          { "@type": "ListItem", position: 2, name: item.breadcrumbs.localeLabel, item: localeHomeUrl },
          { "@type": "ListItem", position: 3, name: item.breadcrumbs.current, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        inLanguage: item.htmlLang,
        mainEntity: item.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  /* ---- Reusable Native Section Blocks ---- */

  const breadcrumbNav = (
    <nav className="lb-breadcrumb" aria-label="Breadcrumb">
      <Link href="/"><span>{item.breadcrumbs.home}</span></Link>
      <span>/</span>
      <Link href={`/${item.locale}`}><span>{item.breadcrumbs.localeLabel}</span></Link>
      <span>/</span>
      <span>{item.breadcrumbs.current}</span>
    </nav>
  );

  const trustBadgeRow = (
    <div className="lb-badge-row" style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "0 0 18px" }}>
      {item.trustBadges.map((b) => (
        <span
          key={b}
          style={{
            fontSize: 12.5,
            fontWeight: 600,
            padding: "5px 11px",
            borderRadius: 999,
            background: "#fff",
            border: "1px solid #cbd5e1",
            color: "#111815",
          }}
        >
          ✓ {b}
        </span>
      ))}
    </div>
  );

  const studioBlock = (
    <BankConverterStudio
      presetSlug={`${item.locale}-${item.slug}`}
      initialRegion={item.region}
      initialFormat={item.defaultFormat}
      initialSampleText={item.sampleText}
      initialSampleLabel={item.sampleLabel}
      locale={item.locale}
      labels={{
        zeroUploadBadge: localeCopy.zeroUploadBadge,
        dropzoneTitle: localeCopy.dropzoneTitle,
        dropzoneHint: localeCopy.dropzoneHint,
        uploadTabLabel: localeCopy.uploadTabLabel,
        pasteTabLabel: localeCopy.pasteTabLabel,
        sampleHeading: localeCopy.sampleHeading,
        reconciledLabel: localeCopy.reconciledLabel,
        discrepancyLabel: localeCopy.discrepancyLabel,
        exportButton: localeCopy.exportButton,
        freeTierNote: localeCopy.freeTierNote,
      }}
    />
  );

  /* Hero Variants (0..4) */
  const heroSection =
    variant === 1 ? (
      <section className="lb-hero lb-hero-centered">
        {breadcrumbNav}
        <div className="lb-eyebrow">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>{item.eyebrow}</span>
        </div>
        <h1 className="lb-h1">{item.h1}</h1>
        <p className="lb-lead" style={{ textWrap: "balance" }}>{item.lead}</p>
        {trustBadgeRow}
        <div style={{ textAlign: "left" }}>{studioBlock}</div>
      </section>
    ) : variant === 2 ? (
      <section className="lb-hero">
        {breadcrumbNav}
        <div className="lb-exec-hero-grid">
          <div style={{ minWidth: 0 }}>
            <div className="lb-eyebrow">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{item.eyebrow}</span>
            </div>
            <h1 className="lb-h1">{item.h1}</h1>
            <p className="lb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{item.lead}</p>
            {trustBadgeRow}
          </div>
          <aside className="lb-exec-badge-card" aria-label={item.compliance.privacyLabel}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, color: "#6ee7b7", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              <Lock size={15} aria-hidden="true" />
              <span>{item.compliance.jurisdiction}</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, padding: "6px 10px", borderRadius: 8, background: "rgba(16, 185, 129, 0.16)", border: "1px solid rgba(110, 231, 183, 0.35)", color: "#d1fae5" }}>
              {item.compliance.statuteBadge}
            </div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "#cbd5e1" }}>
              {item.compliance.privacyPosture}
            </p>
            <div style={{ fontSize: 12.5, color: "#94a3b8", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 10 }}>
              <strong style={{ color: "#ffffff" }}>{item.compliance.retentionLabel}:</strong> {item.compliance.retentionLaw}
            </div>
          </aside>
        </div>
        {studioBlock}
      </section>
    ) : variant === 3 ? (
      <section className="lb-hero">
        {breadcrumbNav}
        <div className="lb-hero-accent-frame">
          <div className="lb-eyebrow">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>{item.eyebrow}</span>
          </div>
          <h1 className="lb-h1">{item.h1}</h1>
          <p className="lb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{item.lead}</p>
          {trustBadgeRow}
        </div>
        {studioBlock}
      </section>
    ) : variant === 4 ? (
      <section className="lb-hero">
        {breadcrumbNav}
        <div className="lb-hero-minimal-bar">
          <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: "#111815", color: "#6ee7b7" }}>
            {item.nativeCountryName} · {item.currency}
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: "#ecfdf5", color: "#047857", border: "1px solid #a7f3d0" }}>
            {item.compliance.statuteBadge}
          </span>
        </div>
        <h1 className="lb-h1">{item.h1}</h1>
        <p className="lb-lead" style={{ textWrap: "balance" }}>{item.lead}</p>
        {studioBlock}
      </section>
    ) : (
      <section className="lb-hero">
        {breadcrumbNav}
        <div className="lb-eyebrow">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>{item.eyebrow}</span>
        </div>
        <h1 className="lb-h1">{item.h1}</h1>
        <p className="lb-lead" style={{ textWrap: "balance" }}>{item.lead}</p>
        {trustBadgeRow}
        {studioBlock}
      </section>
    );

  /* Split Intro + Telemetry + OG Visual (Image #1 of 4) */
  const splitIntroSection = (
    <section key="split" className="lb-section">
      <div className="lb-grid-2" style={{ alignItems: "start", gap: 28 }}>
        <div style={{ minWidth: 0 }}>
          <h2 className="lb-section-title" style={{ marginTop: 0 }}>{item.whyHeading}</h2>
          <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--lb-ink)", lineHeight: 1.55, margin: "0 0 12px" }}>
            {item.whyLead}
          </p>
          {item.whyParagraphs.map((para, i) => (
            <p key={i} style={{ fontSize: 15, color: "var(--lb-ink-muted)", lineHeight: 1.7, margin: "0 0 12px" }}>
              {para}
            </p>
          ))}
          <div style={{ marginTop: 14, padding: 14, borderRadius: 12, background: "#ecfdf5", border: "1px solid #a7f3d0", fontSize: 14, color: "#065f46" }}>
            <strong>{item.reconciliationNoteLabel}</strong> {item.reconciliationNote}
          </div>
        </div>

        <div style={{ display: "grid", gap: 18, minWidth: 0 }}>
          <div style={{ background: "#111815", color: "#f4f7f5", borderRadius: 16, padding: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: "#6ee7b7", textTransform: "uppercase", marginBottom: 12 }}>
              {item.specTitle}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 100%), 1fr))", gap: 12 }}>
              {item.specMetrics.map((m) => (
                <div key={m.label} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: "10px 12px", minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase" }}>{m.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <figure className="lb-visual-frame" style={{ margin: 0 }}>
            <img
              src={item.ogImage}
              alt={item.h1}
              width={1200}
              height={630}
              loading="eager"
            />
            <figcaption className="lb-visual-caption">
              {item.nativeCountryName} ({item.currency}) · {item.formatsHighlight}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );

  /* KPI Strip + Narrative + OG Visual (Archetype 3) */
  const kpiAndWhySection = (
    <section key="kpi-why" className="lb-section">
      <div className="lb-kpi-strip" style={{ marginBottom: 24 }}>
        {item.specMetrics.map((m) => (
          <div key={m.label} className="lb-kpi-card">
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#6ee7b7" }}>
              {m.label}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, marginTop: 6, lineHeight: 1.4 }}>{m.value}</div>
          </div>
        ))}
      </div>
      <div className="lb-grid-2" style={{ alignItems: "center", gap: 26 }}>
        <div style={{ minWidth: 0 }}>
          <h2 className="lb-section-title" style={{ marginTop: 0 }}>{item.whyHeading}</h2>
          <p style={{ fontSize: 16, fontWeight: 700, color: "var(--lb-ink)", lineHeight: 1.55, margin: "0 0 12px" }}>
            {item.whyLead}
          </p>
          {item.whyParagraphs.map((para, i) => (
            <p key={i} style={{ fontSize: 14.8, color: "var(--lb-ink-muted)", lineHeight: 1.7, margin: "0 0 12px" }}>
              {para}
            </p>
          ))}
        </div>
        <figure className="lb-visual-frame" style={{ margin: 0 }}>
          <img src={item.ogImage} alt={item.h1} width={1200} height={630} loading="eager" />
          <figcaption className="lb-visual-caption">
            {item.nativeCountryName} ({item.currency}) · {item.formatsHighlight}
          </figcaption>
        </figure>
      </div>
    </section>
  );

  /* Visual Walkthrough Variants (Images #2, #3, #4 of 4) */
  const visualGallery3Col = (
    <section key="visuals-3col" className="lb-section">
      <h2 className="lb-section-title">{item.visualsHeading}</h2>
      <p style={{ color: "var(--lb-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "0 0 18px" }}>
        {item.visualsIntro}
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 18 }}>
        {item.visuals.map((v) => (
          <figure key={v.src} className="lb-card" style={{ margin: 0, padding: 0, overflow: "hidden" }}>
            <img src={v.src} alt={v.alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
            <figcaption style={{ padding: 16 }}>
              <h3 style={{ margin: "0 0 6px", fontSize: 17, color: "var(--lb-ink)" }}>{v.title}</h3>
              <p style={{ margin: 0, fontSize: 14, color: "var(--lb-ink-muted)", lineHeight: 1.55 }}>{v.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );

  const visualBentoSection = (
    <section key="visuals-bento" className="lb-section">
      <h2 className="lb-section-title">{item.visualsHeading}</h2>
      <p style={{ color: "var(--lb-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "0 0 18px" }}>
        {item.visualsIntro}
      </p>
      <div className="lb-bento-visuals">
        {item.visuals.map((v) => (
          <figure key={v.src} className="lb-card" style={{ margin: 0, padding: 0, overflow: "hidden" }}>
            <img src={v.src} alt={v.alt} width={1200} height={750} style={{ width: "100%", height: "auto", display: "block" }} />
            <figcaption style={{ padding: 18 }}>
              <h3 style={{ margin: "0 0 8px", fontSize: 18, color: "var(--lb-ink)" }}>{v.title}</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--lb-ink-muted)", lineHeight: 1.6 }}>{v.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );

  const visualAlternatingSection = (
    <section key="visuals-alt" className="lb-section">
      <h2 className="lb-section-title">{item.visualsHeading}</h2>
      <p style={{ color: "var(--lb-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "0 0 18px" }}>
        {item.visualsIntro}
      </p>
      <div className="lb-alt-visual-list">
        {item.visuals.map((v, idx) => (
          <figure
            key={v.src}
            className={`lb-alt-visual-row ${idx % 2 === 1 ? "lb-alt-visual-reverse" : ""}`}
            style={{ margin: 0 }}
          >
            <img
              src={v.src}
              alt={v.alt}
              width={1200}
              height={750}
              style={{ width: "100%", height: "auto", display: "block", borderRadius: 12, border: "1px solid var(--lb-border)" }}
            />
            <figcaption style={{ minWidth: 0 }}>
              <span style={{ display: "inline-block", fontSize: 11.5, fontWeight: 700, padding: "3px 9px", borderRadius: 999, background: "#ecfdf5", color: "#047857", marginBottom: 8 }}>
                0{idx + 1} · {item.nativeCountryName}
              </span>
              <h3 style={{ margin: "0 0 8px", fontSize: 19, color: "var(--lb-ink)" }}>{v.title}</h3>
              <p style={{ margin: 0, fontSize: 15, color: "var(--lb-ink-muted)", lineHeight: 1.65 }}>{v.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );

  /* Steps Variants */
  const stepsHorizontalSection = (
    <section key="steps-horiz" className="lb-section">
      <h2 className="lb-section-title">{item.stepsHeading}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 18 }}>
        {item.steps.map((step) => (
          <article key={step.num} className="lb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "#047857",
                color: "#fff",
                fontWeight: 800,
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
              }}
            >
              {step.num}
            </span>
            <h3 style={{ margin: 0, fontSize: 17.5, color: "var(--lb-ink)" }}>{step.title}</h3>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--lb-ink-muted)", lineHeight: 1.6 }}>{step.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );

  const stepsTimelineRailSection = (
    <section key="steps-timeline" className="lb-section">
      <h2 className="lb-section-title">{item.stepsHeading}</h2>
      <div className="lb-timeline-rail">
        {item.steps.map((step) => (
          <article key={step.num} className="lb-timeline-item">
            <span className="lb-timeline-dot">{step.num}</span>
            <h3 style={{ margin: "0 0 6px", fontSize: 17.5, color: "var(--lb-ink)" }}>{step.title}</h3>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--lb-ink-muted)", lineHeight: 1.6 }}>{step.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );

  const stepsCompactSection = (
    <section key="steps-compact" className="lb-section">
      <h2 className="lb-section-title">{item.stepsHeading}</h2>
      <div className="lb-compact-steps">
        {item.steps.map((step) => (
          <article key={step.num} className="lb-compact-step-card">
            <span style={{ flexShrink: 0, fontFamily: "var(--lb-font-mono)", fontSize: 13, fontWeight: 800, padding: "4px 8px", borderRadius: 8, background: "#ecfdf5", color: "#047857" }}>
              {step.num}
            </span>
            <div style={{ minWidth: 0 }}>
              <h3 style={{ margin: "0 0 4px", fontSize: 15.5, color: "var(--lb-ink)" }}>{step.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--lb-ink-muted)", lineHeight: 1.55 }}>{step.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );

  const stepsQuickStartBanner = (
    <section key="steps-quickstart" className="lb-section">
      <div className="lb-quickstart-banner">
        <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6ee7b7", marginBottom: 6 }}>
          01 · 02 · 03 — {item.nativeCountryName}
        </div>
        <h2 className="lb-section-title" style={{ margin: 0, color: "#ffffff" }}>{item.stepsHeading}</h2>
        <div className="lb-quickstart-grid">
          {item.steps.map((step) => (
            <article key={step.num} className="lb-quickstart-item">
              <div style={{ fontFamily: "var(--lb-font-mono)", fontSize: 12, fontWeight: 800, color: "#6ee7b7", marginBottom: 6 }}>
                {step.num}
              </div>
              <h3 style={{ margin: "0 0 6px", fontSize: 16, color: "#ffffff" }}>{step.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "#cbd5e1", lineHeight: 1.55 }}>{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  /* Native Country Compliance Matrix */
  const complianceSection = (
    <section key="compliance" className="lb-section">
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
        <h2 className="lb-section-title" style={{ margin: 0 }}>{item.compliance.heading}</h2>
        <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: "#ecfdf5", color: "#047857", border: "1px solid #a7f3d0" }}>
          {item.compliance.statuteBadge}
        </span>
      </div>
      <p style={{ color: "var(--lb-ink-muted)", fontSize: 15, lineHeight: 1.65, maxWidth: 860, margin: "0 0 18px" }}>
        {item.compliance.summary}
      </p>
      <div className="lb-grid-2" style={{ gap: 16 }}>
        {item.compliance.rules.map((r) => (
          <article key={r.code} className="lb-card" style={{ borderLeft: "4px solid #047857", padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
              <span style={{ fontSize: 11.5, fontWeight: 800, padding: "2px 8px", borderRadius: 6, background: "#ecfdf5", color: "#065f46", fontFamily: "monospace" }}>
                {r.code}
              </span>
              <h3 style={{ margin: 0, fontSize: 15.5, color: "var(--lb-ink)" }}>{r.title}</h3>
            </div>
            <p style={{ margin: 0, fontSize: 13.8, color: "var(--lb-ink-muted)", lineHeight: 1.55 }}>{r.detail}</p>
          </article>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 14, marginTop: 16 }}>
        <div className="lb-card" style={{ background: "#f8fafc", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#475569" }}>{item.compliance.retentionLabel}</div>
          <div style={{ fontSize: 13.5, color: "var(--lb-ink)", marginTop: 4, lineHeight: 1.5 }}>{item.compliance.retentionLaw}</div>
        </div>
        <div className="lb-card" style={{ background: "#f8fafc", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#475569" }}>{item.compliance.schemaLabel}</div>
          <div style={{ fontSize: 13.5, color: "var(--lb-ink)", marginTop: 4, lineHeight: 1.5 }}>{item.compliance.importSchema}</div>
        </div>
        <div className="lb-card" style={{ background: "#ecfdf5", borderColor: "#a7f3d0", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#065f46" }}>{item.compliance.privacyLabel} ({item.compliance.jurisdiction})</div>
          <div style={{ fontSize: 13.5, color: "#064e3b", marginTop: 4, lineHeight: 1.5 }}>{item.compliance.privacyPosture}</div>
        </div>
      </div>
    </section>
  );

  /* Capabilities */
  const capabilitiesSection = (
    <section key="caps" className="lb-section">
      <h2 className="lb-section-title">{item.capabilitiesHeading}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 16 }}>
        {item.capabilities.map((cap, idx) => (
          <div key={idx} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 4px" }}>
            <span
              style={{
                flexShrink: 0,
                width: 24,
                height: 24,
                borderRadius: 999,
                background: "#d1fae5",
                color: "#047857",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 2,
              }}
            >
              <Check size={14} aria-hidden="true" />
            </span>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--lb-ink)", lineHeight: 1.6 }}>{cap}</p>
          </div>
        ))}
      </div>
    </section>
  );

  /* Scope */
  const scopeSection = (
    <section key="scope" className="lb-section">
      <h2 className="lb-section-title">{item.scopeHeading}</h2>
      <div className="lb-grid-2" style={{ gap: 20 }}>
        <article className="lb-card" style={{ borderTop: "4px solid #047857" }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 17, color: "#065f46" }}>{item.inScopeTitle}</h3>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, color: "var(--lb-ink)" }}>
            {item.inScope.map((entry) => <li key={entry}>{entry}</li>)}
          </ul>
        </article>
        <article className="lb-card" style={{ borderTop: "4px solid #d97706" }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 17, color: "#92400e" }}>{item.outScopeTitle}</h3>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, color: "var(--lb-ink-muted)" }}>
            {item.outScope.map((entry) => <li key={entry}>{entry}</li>)}
          </ul>
        </article>
      </div>
    </section>
  );

  /* Personas */
  const personasSection = (
    <section key="personas" className="lb-section">
      <h2 className="lb-section-title">{item.personasHeading}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(270px, 100%), 1fr))", gap: 18 }}>
        {item.personas.map((p) => (
          <article key={p.role} className="lb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: "#ecfdf5", color: "#047857" }}>
              {p.badge}
            </span>
            <h3 style={{ margin: 0, fontSize: 17.5, color: "var(--lb-ink)" }}>{p.role}</h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--lb-ink-muted)", lineHeight: 1.6 }}>
              <strong>{item.scenarioLabel}</strong> {p.scenario}
            </p>
            <p style={{ margin: 0, fontSize: 14, color: "var(--lb-ink)", lineHeight: 1.6 }}>
              <strong>{item.outcomeLabel}</strong> {p.outcome}
            </p>
            <p style={{ margin: "auto 0 0", paddingTop: 10, borderTop: "1px solid #e2e8f0", fontSize: 13.5, fontWeight: 700, color: "#047857" }}>
              {item.takeawayLabel} {p.takeaway}
            </p>
          </article>
        ))}
      </div>
    </section>
  );

  const orderedMiddleSections =
    variant === 0
      ? [
          splitIntroSection,
          visualGallery3Col,
          stepsHorizontalSection,
          complianceSection,
          capabilitiesSection,
          scopeSection,
          personasSection,
        ]
      : variant === 1
        ? [
            visualBentoSection,
            stepsTimelineRailSection,
            complianceSection,
            splitIntroSection,
            capabilitiesSection,
            scopeSection,
            personasSection,
          ]
        : variant === 2
          ? [
              complianceSection,
              visualAlternatingSection,
              stepsCompactSection,
              splitIntroSection,
              capabilitiesSection,
              scopeSection,
              personasSection,
            ]
          : variant === 3
            ? [
                personasSection,
                visualGallery3Col,
                kpiAndWhySection,
                stepsHorizontalSection,
                complianceSection,
                capabilitiesSection,
                scopeSection,
              ]
            : [
                stepsQuickStartBanner,
                splitIntroSection,
                complianceSection,
                visualBentoSection,
                capabilitiesSection,
                scopeSection,
                personasSection,
              ];

  return (
    <div className="lb-container" lang={item.htmlLang} data-layout-archetype={variant}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      {heroSection}

      <SaasConversionShowcase locale={item.locale} privacyBadge="EU GDPR" />

      {orderedMiddleSections}

      {/* Credit Packs (H2 #8) */}
      <section className="lb-section">
        <h2 className="lb-section-title">{item.pricingHeading}</h2>
        <p style={{ color: "var(--lb-ink-muted)", fontSize: 15, maxWidth: 760, margin: "0 0 18px" }}>
          {item.pricingSub}
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(270px, 100%), 1fr))", gap: 18 }}>
          {CREDIT_PACKS.map((pack) => (
            <article
              key={pack.id}
              className="lb-card"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                border: pack.badge === "Most Popular" ? "2px solid #047857" : undefined,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <h3 style={{ margin: 0, fontSize: 18 }}>{pack.name}</h3>
                {pack.badge && (
                  <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 9px", borderRadius: 999, background: "#ecfdf5", color: "#047857" }}>
                    {pack.badge}
                  </span>
                )}
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "var(--lb-ink)" }} translate="no" className="notranslate">
                ${pack.priceUsd}{" "}
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--lb-ink-muted)" }}>
                  {item.pricingUnitLabel}: {pack.pages}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--lb-ink-muted)" }}>{pack.summary}</p>
              <ul style={{ margin: "4px 0 12px", paddingLeft: 18, display: "grid", gap: 6, fontSize: 13, color: "var(--lb-ink)" }}>
                {pack.features.slice(0, 3).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <DirectCheckoutButton
                packId={pack.id}
                priceUsd={pack.priceUsd}
                label={`${item.pricingCtaPrefix} ${pack.name} ($${pack.priceUsd})`}
                primary={pack.badge === "Most Popular"}
              />
            </article>
          ))}
        </div>
      </section>

      {/* Native FAQs (H2 #9) */}
      <section className="lb-section">
        <h2 className="lb-section-title">{item.faqHeading}</h2>
        <div className="lb-faq-list">
          {item.faqs.map((faq) => (
            <div key={faq.q} className="lb-faq-item">
              <h3 className="lb-faq-q">{faq.q}</h3>
              <p className="lb-faq-a">{faq.a}</p>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 24,
            padding: 18,
            borderRadius: 14,
            border: "1px dashed #94a3b8",
            background: "#f8fafc",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start", maxWidth: 820 }}>
            <ShieldAlert size={20} color="#047857" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <div>
              <strong style={{ display: "block", fontSize: 14.5, marginBottom: 4 }}>{item.noticeHeading}</strong>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--lb-ink-muted)", lineHeight: 1.55 }}>{item.noticeBody}</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/privacy" className="lb-tab-btn" style={{ textDecoration: "none", minHeight: 40 }}>
              <span>{item.privacyLinkLabel}</span>
            </Link>
            <Link href="/terms" className="lb-tab-btn" style={{ textDecoration: "none", minHeight: 40 }}>
              <span>{item.termsLinkLabel}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Related EU & Nordic + Global Converters (H2 #10) */}
      <section className="lb-section">
        <h2 className="lb-section-title">{item.relatedHeading}</h2>
        <div className="lb-preset-grid" style={{ marginBottom: 24 }}>
          {otherEuPages.map((eu) => (
            <Link key={`${eu.locale}-${eu.slug}`} href={`/${eu.locale}/${eu.slug}`} className="lb-preset-link">
              <strong>{eu.shortFooterLabel}</strong>
              <span className="lb-preset-meta">
                {eu.nativeCountryName} · {eu.currency} · {eu.formatsHighlight}
              </span>
            </Link>
          ))}
        </div>

        <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 12px", color: "var(--lb-ink)" }}>
          {item.relatedGlobalHeading}
        </h3>
        <div className="lb-preset-grid">
          {globalPresets.map((preset) => (
            <Link key={preset.slug} href={`/converters/${preset.slug}`} className="lb-preset-link">
              <strong>{preset.bankName}</strong>
              <span className="lb-preset-meta">
                {preset.country} · {preset.currency} · {preset.defaultFormat.replace("_", " ").toUpperCase()}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
