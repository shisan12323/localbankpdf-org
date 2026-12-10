import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ShieldAlert, ShieldCheck } from "lucide-react";
import { BankConverterStudio } from "@/components/BankConverterStudio";
import { getAccountingComplianceProfile } from "@/lib/country-accounting-compliance";
import { getConverterRichContent } from "@/lib/converter-inner-content";
import { CONVERTER_PRESETS, getPresetBySlug } from "@/lib/converter-presets";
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

  const splitIntroSection = (
    <section key="split" className="lb-section">
      <div className="lb-grid-2" style={{ alignItems: "start", gap: 28 }}>
        <div>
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

        <div style={{ display: "grid", gap: 18 }}>
          <div style={{ background: "#111815", color: "#f4f7f5", borderRadius: 16, padding: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: "#6ee7b7", textTransform: "uppercase", marginBottom: 12 }}>
              {rich.specTitle}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {rich.specMetrics.map((m) => (
                <div key={m.label} style={{ background: "rgba(255,255,255,0.06)", borderRadius: 10, padding: "10px 12px" }}>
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

  const visualShowcaseSection = (
    <section key="visuals" className="lb-section">
      <h2 className="lb-section-title">{rich.visualsHeading}</h2>
      <p style={{ color: "var(--lb-ink-muted)", fontSize: 15.5, maxWidth: 780, margin: "0 0 18px" }}>
        {rich.visualsIntro}
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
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

  const stepsSection = (
    <section key="steps" className="lb-section">
      <h2 className="lb-section-title">{rich.stepsHeading}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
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

  const capabilitiesSection = (
    <section key="caps" className="lb-section">
      <h2 className="lb-section-title">{rich.capabilitiesHeading}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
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

  const orderedCoreSections =
    rich.layoutVariant === 0
      ? [visualShowcaseSection, splitIntroSection, stepsSection, capabilitiesSection]
      : rich.layoutVariant === 1
        ? [splitIntroSection, stepsSection, visualShowcaseSection, capabilitiesSection]
        : [visualShowcaseSection, capabilitiesSection, splitIntroSection, stepsSection];

  return (
    <div className="lb-container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <section className="lb-hero">
        <nav className="lb-breadcrumb" aria-label="Breadcrumb">
          <Link href="/"><span>Home</span></Link>
          <span>/</span>
          <Link href="/#converters"><span>Converters</span></Link>
          <span>/</span>
          <span>{preset.bankName}</span>
        </nav>

        <div className="lb-eyebrow">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>
            {preset.country} · {preset.currency} · 0 Bytes Uploaded · DSGVO / GDPR Local Engine
          </span>
        </div>

        <h1 className="lb-h1">{preset.h1}</h1>
        <p className="lb-lead" style={{ textWrap: "balance" }}>{preset.lead}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "0 0 18px" }}>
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

        <BankConverterStudio
          presetSlug={preset.slug}
          initialRegion={preset.region}
          initialFormat={preset.defaultFormat}
          initialSampleText={preset.sampleText}
          initialSampleLabel={`${preset.bankName} (${preset.currency})`}
        />
      </section>

      {orderedCoreSections}

      {/* Jurisdiction Privacy & Statutory Bookkeeping Compliance Card */}
      <section className="lb-section">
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
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, padding: "2px 8px", borderRadius: 6, background: "#ecfdf5", color: "#065f46", fontFamily: "monospace" }}>
                  {r.code}
                </span>
                <h3 style={{ margin: 0, fontSize: 15.5, color: "var(--lb-ink)" }}>{r.title}</h3>
              </div>
              <p style={{ margin: 0, fontSize: 13.8, color: "var(--lb-ink-muted)", lineHeight: 1.55 }}>{r.detail}</p>
            </article>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14, marginTop: 16 }}>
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

      {/* Capabilities vs Honest Boundaries */}
      <section className="lb-section">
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

      {/* Who Uses & Real-World Scenarios */}
      <section className="lb-section">
        <h2 className="lb-section-title">{rich.personasHeading}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 18 }}>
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

      {/* User Reviews */}
      <section className="lb-section">
        <h2 className="lb-section-title">{rich.reviewsHeading}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 18 }}>
          {rich.reviews.map((r) => (
            <article key={r.author} className="lb-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <p style={{ margin: 0, fontSize: 14.5, color: "var(--lb-ink)", lineHeight: 1.65 }}>&ldquo;{r.quote}&rdquo;</p>
              <div style={{ marginTop: "auto", paddingTop: 10, borderTop: "1px solid #e2e8f0" }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{r.author}</div>
                <div style={{ fontSize: 12.5, color: "var(--lb-ink-muted)" }}>{r.role} · {r.context}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Single-Source Pricing */}
      <section className="lb-section">
        <h2 className="lb-section-title">{rich.pricingHeading}</h2>
        <p style={{ color: "var(--lb-ink-muted)", fontSize: 15, maxWidth: 760, margin: "0 0 18px" }}>{rich.pricingSub}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 18 }}>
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
