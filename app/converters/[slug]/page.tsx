import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { BankConverterStudio } from "@/components/BankConverterStudio";
import { SaasConversionShowcase } from "@/components/SaasConversionShowcase";
import { GovTaxCalloutBanner } from "@/components/GovTaxCalloutBanner";
import { getAccountingComplianceProfile } from "@/lib/country-accounting-compliance";
import { getConverterRichContent } from "@/lib/converter-inner-content";
import { CONVERTER_PRESETS, getPresetBySlug } from "@/lib/converter-presets";
import { EU_CONVERTER_HREFLANG_MAP } from "@/lib/eu-localized-converters";
import { CREDIT_PACKS, SITE_CONFIG } from "@/lib/site-config";

export function generateStaticParams() {
  return CONVERTER_PRESETS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preset = getPresetBySlug(slug);
  if (!preset) return {};

  return {
    title: preset.title,
    description: preset.metaDescription,
    alternates: {
      canonical: `/converters/${preset.slug}`,
      ...(preset.slug === "bank-statement-pdf-to-excel" ? { languages: EU_CONVERTER_HREFLANG_MAP } : {}),
    },
    openGraph: {
      title: preset.title,
      description: preset.metaDescription,
      url: `/converters/${preset.slug}`,
      images: [
        {
          url: preset.ogImage,
          width: 1200,
          height: 630,
          alt: preset.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: preset.title,
      description: preset.metaDescription,
      images: [preset.ogImage],
    },
  };
}

export default async function ConverterPresetPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const presetIndex = CONVERTER_PRESETS.findIndex((p) => p.slug === slug);
  const preset = presetIndex >= 0 ? CONVERTER_PRESETS[presetIndex] : getPresetBySlug(slug);
  if (!preset) notFound();

  const rich = getConverterRichContent(preset, Math.max(0, presetIndex));
  const compliance = getAccountingComplianceProfile(preset);
  const variant = rich.layoutVariant;
  const relatedSame = CONVERTER_PRESETS.filter(
    (p) => p.slug !== preset.slug && (p.category === preset.category || p.region === preset.region)
  );
  const related = [
    ...relatedSame,
    ...CONVERTER_PRESETS.filter((p) => p.slug !== preset.slug && !relatedSame.some((r) => r.slug === p.slug)),
  ].slice(0, 6);

  const pageUrl = `${SITE_CONFIG.baseUrl}/converters/${preset.slug}`;

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: `${preset.bankName} Converter — ${SITE_CONFIG.brandName}`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web Browser (Local Client-Side)",
        url: pageUrl,
        image: `${SITE_CONFIG.baseUrl}${preset.ogImage}`,
        description: preset.metaDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "HowTo",
        name: rich.stepsHeading,
        step: rich.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.detail,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.baseUrl },
          { "@type": "ListItem", position: 2, name: "Converters", item: `${SITE_CONFIG.baseUrl}/#converters` },
          { "@type": "ListItem", position: 3, name: preset.bankName, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: rich.faqs.map((f) => ({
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

  /* ---- Reusable Section Blocks styled per Archetype ---- */

  const breadcrumbNav = (
    <nav className="lb-breadcrumb" aria-label="Breadcrumb">
      <Link href="/"><span>Home</span></Link>
      <span>/</span>
      <Link href="/#converters"><span>Converters</span></Link>
      <span>/</span>
      <span>{preset.bankName}</span>
    </nav>
  );

  const trustBadgeRow = (
    <div className="lb-badge-row" style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "0 0 18px" }}>
      {rich.trustBadges.map((b) => (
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
    <>
      <BankConverterStudio
        presetSlug={preset.slug}
        initialRegion={preset.region}
        initialFormat={preset.defaultFormat}
        initialSampleText={preset.sampleText}
        initialSampleLabel={`${preset.bankName} (${preset.currency})`}
      />
      <GovTaxCalloutBanner slug={preset.slug} />
    </>
  );

  /* Hero Variants (0..4) */
  const heroSection =
    variant === 1 ? (
      /* Archetype 1: Centered Hero */
      <section className="lb-hero lb-hero-centered">
        {breadcrumbNav}
        <div className="lb-eyebrow">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>{preset.country} · {preset.currency} · 0 Bytes Uploaded · Local Engine</span>
        </div>
        <h1 className="lb-h1">{preset.h1}</h1>
        <p className="lb-lead" style={{ textWrap: "balance" }}>{preset.lead}</p>
        {trustBadgeRow}
        <div style={{ textAlign: "left" }}>{studioBlock}</div>
      </section>
    ) : variant === 2 ? (
      /* Archetype 2: Split Executive Hero (headline left + statutory privacy badge right) */
      <section className="lb-hero">
        {breadcrumbNav}
        <div className="lb-exec-hero-grid">
          <div style={{ minWidth: 0 }}>
            <div className="lb-eyebrow">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{preset.country} · {preset.currency} · Zero-Upload Local Workbench</span>
            </div>
            <h1 className="lb-h1">{preset.h1}</h1>
            <p className="lb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{preset.lead}</p>
            {trustBadgeRow}
          </div>
          <aside className="lb-exec-badge-card" aria-label="Statutory privacy posture">
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, color: "#6ee7b7", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              <Lock size={15} aria-hidden="true" />
              <span>{compliance.jurisdiction}</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, padding: "6px 10px", borderRadius: 8, background: "rgba(16, 185, 129, 0.16)", border: "1px solid rgba(110, 231, 183, 0.35)", color: "#d1fae5" }}>
              {compliance.statuteBadge}
            </div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "#cbd5e1" }}>
              {compliance.privacyPosture}
            </p>
            <div style={{ fontSize: 12.5, color: "#94a3b8", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 10 }}>
              <strong style={{ color: "#ffffff" }}>Retention:</strong> {compliance.retentionLaw}
            </div>
          </aside>
        </div>
        {studioBlock}
      </section>
    ) : variant === 3 ? (
      /* Archetype 3: Accent-Bordered Hero */
      <section className="lb-hero">
        {breadcrumbNav}
        <div className="lb-hero-accent-frame">
          <div className="lb-eyebrow">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>
              {preset.country} · {preset.currency} · 0 Bytes Uploaded ·{" "}
              {preset.region === "eu"
                ? "DSGVO / GDPR Ready"
                : preset.region === "uk"
                ? "UK GDPR · Zero-Upload"
                : "100% Local Privacy"}
            </span>
          </div>
          <h1 className="lb-h1">{preset.h1}</h1>
          <p className="lb-lead" style={{ textWrap: "balance", marginBottom: 14 }}>{preset.lead}</p>
          {trustBadgeRow}
        </div>
        {studioBlock}
      </section>
    ) : variant === 4 ? (
      /* Archetype 4: Minimal Pill Hero */
      <section className="lb-hero">
        {breadcrumbNav}
        <div className="lb-hero-minimal-bar">
          <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: "#111815", color: "#6ee7b7" }}>
            0 BYTES UPLOADED
          </span>
          <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: "#ecfdf5", color: "#047857", border: "1px solid #a7f3d0" }}>
            {preset.country} · {preset.currency}
          </span>
          <span style={{ fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 999, background: "#fff", color: "#334155", border: "1px solid #cbd5e1" }}>
            {preset.defaultFormat.replace("_", " ").toUpperCase()} READY
          </span>
        </div>
        <h1 className="lb-h1">{preset.h1}</h1>
        <p className="lb-lead" style={{ textWrap: "balance" }}>{preset.lead}</p>
        {studioBlock}
      </section>
    ) : (
      /* Archetype 0: Default Editorial Hero */
      <section className="lb-hero">
        {breadcrumbNav}
        <div className="lb-eyebrow">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>
            {preset.country} · {preset.currency} · 0 Bytes Uploaded ·{" "}
            {preset.region === "eu"
              ? "DSGVO / GDPR Local Engine"
              : preset.region === "uk"
              ? "UK GDPR Local Engine"
              : "100% Private Local Engine"}
          </span>
        </div>
        <h1 className="lb-h1">{preset.h1}</h1>
        <p className="lb-lead" style={{ textWrap: "balance" }}>{preset.lead}</p>
        {trustBadgeRow}
        {studioBlock}
      </section>
    );

  /* Split Intro + Dark Telemetry Card + OG Visual */
  const splitIntroSection = (
    <section key="split" className="lb-section">
      <div className="lb-grid-2" style={{ alignItems: "start", gap: 28 }}>
        <div style={{ minWidth: 0 }}>
          <h2 className="lb-section-title" style={{ marginTop: 0 }}>{rich.whyHeading}</h2>
          <p style={{ fontSize: 16.5, fontWeight: 700, color: "var(--lb-ink)", lineHeight: 1.55, margin: "0 0 12px" }}>
            {rich.whyLead}
          </p>
          {rich.whyParagraphs.map((para, i) => (
            <p key={i} style={{ fontSize: 15, color: "var(--lb-ink-muted)", lineHeight: 1.7, margin: "0 0 12px" }}>
              {para}
            </p>
          ))}
          <div style={{ marginTop: 14, padding: 14, borderRadius: 12, background: "#ecfdf5", border: "1px solid #a7f3d0", fontSize: 14, color: "#065f46" }}>
            <strong>Reconciliation Note:</strong> {preset.reconciliationNote}
          </div>
        </div>

        <div style={{ display: "grid", gap: 18, minWidth: 0 }}>
          <div style={{ background: "#111815", color: "#f4f7f5", borderRadius: 16, padding: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: "#6ee7b7", textTransform: "uppercase", marginBottom: 12 }}>
              {rich.specTitle}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 100%), 1fr))", gap: 12 }}>
              {rich.specMetrics.map((m) => (
                <div key={m.label} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: "10px 12px", minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase" }}>{m.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <figure className="lb-visual-frame" style={{ margin: 0 }}>
            <img
              src={preset.ogImage}
              alt={`${preset.h1} visual ledger verification blueprint`}
              width={1200}
              height={630}
              loading="eager"
            />
            <figcaption className="lb-visual-caption">
              {preset.bankName} ({preset.country} · {preset.currency}) — {preset.reconciliationNote}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );

  /* KPI Strip + Narrative (used in Archetype 3) */
  const kpiAndWhySection = (
    <section key="kpi-why" className="lb-section">
      <div className="lb-kpi-strip" style={{ marginBottom: 24 }}>
        {rich.specMetrics.map((m) => (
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
          <h2 className="lb-section-title" style={{ marginTop: 0 }}>{rich.whyHeading}</h2>
          <p style={{ fontSize: 16, fontWeight: 700, color: "var(--lb-ink)", lineHeight: 1.55, margin: "0 0 12px" }}>
            {rich.whyLead}
          </p>
          {rich.whyParagraphs.map((para, i) => (
            <p key={i} style={{ fontSize: 14.8, color: "var(--lb-ink-muted)", lineHeight: 1.7, margin: "0 0 12px" }}>
              {para}
            </p>
          ))}
        </div>
        <figure className="lb-visual-frame" style={{ margin: 0 }}>
          <img
            src={preset.ogImage}
            alt={`${preset.h1} visual ledger verification blueprint`}
            width={1200}
            height={630}
            loading="eager"
          />
          <figcaption className="lb-visual-caption">
            {preset.bankName} ({preset.country} · {preset.currency}) — {preset.reconciliationNote}
          </figcaption>
        </figure>
      </div>
    </section>
  );

  /* Visual Showcase Variants: 3-col gallery | Bento (1 wide + 2 half) | Alternating rows */
  const visualGallery3Col = (
    <section key="visuals-3col" className="lb-section">
      <h2 className="lb-section-title">{rich.visualsHeading}</h2>
      <p style={{ color: "var(--lb-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "0 0 18px" }}>
        {rich.visualsIntro}
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 18 }}>
        {rich.visuals.map((v) => (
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
      <h2 className="lb-section-title">{rich.visualsHeading}</h2>
      <p style={{ color: "var(--lb-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "0 0 18px" }}>
        {rich.visualsIntro}
      </p>
      <div className="lb-bento-visuals">
        {rich.visuals.map((v) => (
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
      <h2 className="lb-section-title">{rich.visualsHeading}</h2>
      <p style={{ color: "var(--lb-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "0 0 18px" }}>
        {rich.visualsIntro}
      </p>
      <div className="lb-alt-visual-list">
        {rich.visuals.map((v, idx) => (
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
                STEP 0{idx + 1} · VERIFIED VIEW
              </span>
              <h3 style={{ margin: "0 0 8px", fontSize: 19, color: "var(--lb-ink)" }}>{v.title}</h3>
              <p style={{ margin: 0, fontSize: 15, color: "var(--lb-ink-muted)", lineHeight: 1.65 }}>{v.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );

  /* Steps Variants: Horizontal cards | Vertical timeline rail | Compact strip | Dark Quick-Start Banner */
  const stepsHorizontalSection = (
    <section key="steps-horiz" className="lb-section">
      <h2 className="lb-section-title">{rich.stepsHeading}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 18 }}>
        {rich.steps.map((step) => (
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
      <h2 className="lb-section-title">{rich.stepsHeading}</h2>
      <div className="lb-timeline-rail">
        {rich.steps.map((step) => (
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
      <h2 className="lb-section-title">{rich.stepsHeading}</h2>
      <div className="lb-compact-steps">
        {rich.steps.map((step) => (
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
          3-STEP LOCAL QUICK-START
        </div>
        <h2 className="lb-section-title" style={{ margin: 0, color: "#ffffff" }}>{rich.stepsHeading}</h2>
        <div className="lb-quickstart-grid">
          {rich.steps.map((step) => (
            <article key={step.num} className="lb-quickstart-item">
              <div style={{ fontFamily: "var(--lb-font-mono)", fontSize: 12, fontWeight: 800, color: "#6ee7b7", marginBottom: 6 }}>
                STEP {step.num}
              </div>
              <h3 style={{ margin: "0 0 6px", fontSize: 16, color: "#ffffff" }}>{step.title}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "#cbd5e1", lineHeight: 1.55 }}>{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  /* Compliance Matrix */
  const complianceSection = (
    <section key="compliance" className="lb-section">
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }}>
        <h2 className="lb-section-title" style={{ margin: 0 }}>{compliance.heading}</h2>
        <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: "#ecfdf5", color: "#047857", border: "1px solid #a7f3d0" }}>
          {compliance.statuteBadge}
        </span>
      </div>
      <p style={{ color: "var(--lb-ink-muted)", fontSize: 15, lineHeight: 1.65, maxWidth: 860, margin: "0 0 18px" }}>
        {compliance.summary}
      </p>
      <div className="lb-grid-2" style={{ gap: 16 }}>
        {compliance.rules.map((r) => (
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
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#475569" }}>Statutory Retention Law</div>
          <div style={{ fontSize: 13.5, color: "var(--lb-ink)", marginTop: 4, lineHeight: 1.5 }}>{compliance.retentionLaw}</div>
        </div>
        <div className="lb-card" style={{ background: "#f8fafc", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#475569" }}>Supported Accounting Schema</div>
          <div style={{ fontSize: 13.5, color: "var(--lb-ink)", marginTop: 4, lineHeight: 1.5 }}>{compliance.importSchema}</div>
        </div>
        <div className="lb-card" style={{ background: "#ecfdf5", borderColor: "#a7f3d0", padding: 14 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", color: "#065f46" }}>Data Privacy Posture ({compliance.jurisdiction})</div>
          <div style={{ fontSize: 13.5, color: "#064e3b", marginTop: 4, lineHeight: 1.5 }}>{compliance.privacyPosture}</div>
        </div>
      </div>
    </section>
  );

  /* Capabilities */
  const capabilitiesSection = (
    <section key="caps" className="lb-section">
      <h2 className="lb-section-title">{rich.capabilitiesHeading}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", gap: 16 }}>
        {rich.capabilities.map((cap, idx) => (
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
      <h2 className="lb-section-title">{rich.scopeHeading}</h2>
      <div className="lb-grid-2" style={{ gap: 20 }}>
        <article className="lb-card" style={{ borderTop: "4px solid #047857" }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 17, color: "#065f46" }}>{rich.inScopeTitle}</h3>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, color: "var(--lb-ink)" }}>
            {rich.inScope.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
        <article className="lb-card" style={{ borderTop: "4px solid #d97706" }}>
          <h3 style={{ margin: "0 0 10px", fontSize: 17, color: "#92400e" }}>{rich.outScopeTitle}</h3>
          <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, fontSize: 14.5, color: "var(--lb-ink-muted)" }}>
            {rich.outScope.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      </div>
    </section>
  );

  /* Personas */
  const personasSection = (
    <section key="personas" className="lb-section">
      <h2 className="lb-section-title">{rich.personasHeading}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(270px, 100%), 1fr))", gap: 18 }}>
        {rich.personas.map((p) => (
          <article key={p.role} className="lb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999, background: "#ecfdf5", color: "#047857" }}>
              {p.badge}
            </span>
            <h3 style={{ margin: 0, fontSize: 17.5, color: "var(--lb-ink)" }}>{p.role}</h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--lb-ink-muted)", lineHeight: 1.6 }}>
              <strong>Scenario:</strong> {p.scenario}
            </p>
            <p style={{ margin: 0, fontSize: 14, color: "var(--lb-ink)", lineHeight: 1.6 }}>
              <strong>Outcome:</strong> {p.outcome}
            </p>
            <p style={{ margin: "auto 0 0", paddingTop: 10, borderTop: "1px solid #e2e8f0", fontSize: 13.5, fontWeight: 700, color: "#047857" }}>
              Takeaway: {p.takeaway}
            </p>
          </article>
        ))}
      </div>
    </section>
  );

  /* Assemble 5 Distinct Archetypes */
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
    <div className="lb-container" data-layout-archetype={variant}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      {heroSection}

      <SaasConversionShowcase />

      {orderedMiddleSections}

      {/* Verified Reconciliation & Import Fit (Zero Fabricated Testimonials) */}
      <section className="lb-section">
        <h2 className="lb-section-title">Verified Accounting &amp; Reconciliation Fit for {rich.coreKeyword}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(270px, 100%), 1fr))", gap: 18 }}>
          {rich.reviews.map((r, idx) => (
            <article key={r.context} className="lb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="lb-badge-ok" style={{ alignSelf: "flex-start" }}>
                Import Check #{idx + 1} · {r.context}
              </span>
              <p style={{ margin: 0, fontSize: 14, color: "var(--lb-ink)", lineHeight: 1.65 }}>
                Built for <strong>{r.role}</strong> workflows — reconciles every running balance locally with <code>Δ 0.00</code> math verification before export.
              </p>
              <div style={{ marginTop: "auto", paddingTop: 10, borderTop: "1px solid #e2e8f0", fontSize: 12.5, color: "#047857", fontWeight: 700 }}>
                ✓ Zero-Upload Browser Parsing · 7-Day Guarantee
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Single-Source Pricing */}
      <section className="lb-section">
        <h2 className="lb-section-title">{rich.pricingHeading}</h2>
        <p style={{ color: "var(--lb-ink-muted)", fontSize: 15, maxWidth: 760, margin: "0 0 18px" }}>{rich.pricingSub}</p>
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
                ${pack.priceUsd} <span style={{ fontSize: 13, fontWeight: 600, color: "var(--lb-ink-muted)" }}>one-time · {pack.pages} pages</span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--lb-ink-muted)" }}>{pack.summary}</p>
              <ul style={{ margin: "4px 0 12px", paddingLeft: 18, display: "grid", gap: 6, fontSize: 13.5, color: "var(--lb-ink)" }}>
                {pack.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <Link
                href="/pricing"
                style={{
                  marginTop: "auto",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 44,
                  borderRadius: 10,
                  background: "#047857",
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                <span>Choose {pack.name}</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 6 Deep FAQs */}
      <section className="lb-section">
        <h2 className="lb-section-title">{rich.faqHeading}</h2>
        <div className="lb-faq-list">
          {rich.faqs.map((faq) => (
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
              <strong style={{ display: "block", fontSize: 14.5, marginBottom: 4 }}>{rich.noticeHeading}</strong>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--lb-ink-muted)", lineHeight: 1.55 }}>{rich.noticeBody}</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/privacy" className="lb-tab-btn" style={{ textDecoration: "none", minHeight: 40 }}>
              <span>Privacy Policy</span>
            </Link>
            <Link href="/terms" className="lb-tab-btn" style={{ textDecoration: "none", minHeight: 40 }}>
              <span>Terms of Use</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6 Balanced Related Converters */}
      <section className="lb-section">
        <h2 className="lb-section-title">Related Bank &amp; Accounting Converters</h2>
        <div className="lb-preset-grid">
          {related.map((item) => (
            <Link key={item.slug} href={`/converters/${item.slug}`} className="lb-preset-link">
              <strong>{item.bankName}</strong>
              <span className="lb-preset-meta">
                {item.country} · {item.currency} · {item.defaultFormat.replace("_", " ").toUpperCase()}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
